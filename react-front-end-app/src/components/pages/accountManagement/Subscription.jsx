import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import '../../../styles/settings.css';
import { getSubscription, updateSubscription, cancelSubscription } from '../../../services/subscriptionService.js';
import validateExpirationDate from '../../../shared/validateExpirationDate.js';

function Subscription({ isSubscribed, setIsSubscribed, currentUser, firstName, setMessage, setShowModalWindow }) {
    const navigate = useNavigate();
    //Populate form based on user data
    const [subscribedButton, setSubscribedButton] = useState(false);
    const [subscriptionFee, setSubscriptionFee] = useState("0.00");
    const [subscriptionStartDate, setSubscriptionStartDate] = useState("");

    useEffect(() => {
        if (!currentUser) {
            navigate('/');
            return;
        }

        const loadSubscription = async () => {
            try {
                const subscriptionResponse = await getSubscription();
                if (subscriptionResponse?.status === 200) {
                    const subscriptionData = subscriptionResponse.data;
                    setIsSubscribed(subscriptionData.subscribed);
                    setSubscriptionFee(Number(subscriptionData.subscriptionPrice).toFixed(2));
                    setSubscriptionStartDate(subscriptionData.subscriptionStartDate);
                }
            } catch {
                setMessage(`Sorry, we're experiencing technical difficulties. Please try again later or contact us directly.`);
                setShowModalWindow(true);
            }
        };

        loadSubscription();
    }, [currentUser, navigate, setIsSubscribed]);

    let [subscriptionFormData, setSubscriptionFormData] = useState({
        cancel: ""
    });

    //prepare for CC information (will replace later with CC validator and valid payment form)
    let [cardFormData, setCardFormData] = useState({
        cardholder: "",
        number: "",
        exp: "",
        cvv: "",
        zip: "",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setCardFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    const handleSubChange = (e) => {
        const { name, value } = e.target;
        setSubscriptionFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    const handleSubscriptionButton = (e) => {
        e.preventDefault();
        setSubscribedButton((prev) => !prev);
    }

    const handleNewSubscriptionSubmit = async (e) => {
        e.preventDefault();
        setMessage("");

        //Ensure everything is filled in
        if (!cardFormData.cardholder.trim() || !cardFormData.number.trim() || !cardFormData.exp.trim() || !cardFormData.zip.trim() || !cardFormData.cvv.trim()) {
            setMessage("Please be sure to complete the card information for processing.");
            setShowModalWindow(true);
            return;
        }

        //Cardholder name validation
        if (!/^[a-zA-Z\s\-\']{2,26}$/.test(cardFormData.cardholder.trim())) {
            setMessage("Please ensure your cardholder name is correct.");
            setShowModalWindow(true);
            return;
        }

        // Card number length validation
        if (!/^\d{13,19}$/.test(cardFormData.number.replace(/\s+/g, ''))) {
            setMessage("Please ensure your card number has between 13 and 19 digits.");
            setShowModalWindow(true);
            return;
        }

        //Expiration date validation
        if (!validateExpirationDate(cardFormData.exp)) {
            setMessage("Please ensure your Expiration date is accurate.");
            setShowModalWindow(true);
            return;
        }

        //Zip code validation
        if ((Number(cardFormData.zip.trim()) < 501 || Number(cardFormData.zip.trim()) > 99950) || cardFormData.zip.trim().length < 5) {
            setMessage("Please ensure your Zip code is accurate (between 00501 to 99950).");
            setShowModalWindow(true);
            return;
        }

        //CVV validation
        if (!/^\d{3}$/.test(cardFormData.cvv.replace(/\s+/g, ''))) {
            setMessage("Please ensure your CVV is accurate");
            setShowModalWindow(true);
            return;
        }

        if (!isSubscribed) {
            try {
                const response = await updateSubscription();
                if (response?.status === 200) {
                    const subscriptionStatus = response.data;
                    setSubscriptionStartDate(subscriptionStatus.subscriptionStartDate);
                    setSubscriptionFee(Number(subscriptionStatus.subscriptionPrice).toFixed(2));
                    setIsSubscribed(subscriptionStatus.subscribed);
                    setMessage(`Submitted for processing. Thank you!`);
                    setShowModalWindow(true);

                    setCardFormData({
                        cardholder: "",
                        number: "",
                        exp: "",
                        cvv: "",
                        zip: "",
                    });
                }
            } catch {
                setMessage(`Sorry, we're experiencing technical difficulties. Please try again later or contact us directly.`);
                setShowModalWindow(true);
            }
        }
    };

    const handleSubscriptionCancelSubmit = async (e) => {
        e.preventDefault();
        if (subscriptionFormData.cancel.trim() !== "CANCEL") {
            setMessage(`Please enter the word "CANCEL" to continue with cancel subscription.`);
            setShowModalWindow(true);
            return;
        }

        try {
            //run cancellation, update user to free account + $0.00 fees.
            const response = await cancelSubscription();

            //confirm cancelation status and update props for application use.
            if (response?.status === 200) {
                const cancelStatus = response.data;
                setSubscriptionFee(Number(cancelStatus.subscriptionPrice).toFixed(2));
                setSubscriptionFormData({ cancel: "" });
                setIsSubscribed(cancelStatus.subscribed);
                setMessage(`We're sad to see you change your subscription, but hope you enjoy the free version, ${firstName}!`);
                setShowModalWindow(true);
            }
        } catch {
            setMessage(`We're experiencing technical difficulties, ${firstName}. Please try again later or contact us directly.`);
            setShowModalWindow(true);
        }
    };

    //allow user to subscribe to premium user status; more to come. Can't unsubscribe atm, but will work on it in unit2.
    return (
        <div>
            <div>
                <h3> Subscription Information </h3>
                <label className="switch">
                    <input
                        type="checkbox"
                        name="subscribe"
                        checked={subscribedButton}
                        onChange={handleSubscriptionButton}
                    />
                    <span className="slider round"></span>
                </label>

                {isSubscribed && (
                    <div>
                        <h4 className="switchText">
                            {subscribedButton ? " Cancel Subscription" : "Maintain Subscription"}
                        </h4>
                        <p> <em>Enrollment date:</em> {subscriptionStartDate} </p>
                        <p> <em>Monthly subscription cost:</em> ${subscriptionFee}.</p>
                    </div>
                )}

                {!isSubscribed && (
                    <span className="switchText">
                        {subscribedButton ? " Subscribe Now!" : "Subscription"}
                    </span>
                )}
            </div>

            {subscribedButton && !isSubscribed && (
                <form className="billing-form" onSubmit={handleNewSubscriptionSubmit}>
                    <h3>Billing Information</h3>
                    <label className="formLabel">
                        Please enter the cardholder name as it appears on the card:
                        <input
                            className="formInput"
                            name="cardholder"
                            value={cardFormData.cardholder}
                            type="text"
                            placeholder="Cardholder Name"
                            onChange={handleChange}
                            required />
                    </label>

                    <label className="formLabel">
                        Card Number:
                        <input
                            className="formInput"
                            name="number"
                            value={cardFormData.number}
                            type="text"
                            placeholder="9999 9999 9999 9999"
                            onChange={handleChange}
                            required />
                    </label>

                    <label className="formLabel">
                        Expiration Date:
                        <input
                            className="formInput"
                            name="exp"
                            value={cardFormData.exp}
                            type="text"
                            placeholder="MM/YYYY"
                            onChange={handleChange}
                            required />
                    </label>

                    <label className="formLabel">
                        CVV:
                        <input
                            className="formInput"
                            name="cvv"
                            value={cardFormData.cvv}
                            type="text"
                            placeholder="987"
                            onChange={handleChange}
                            required />
                    </label>

                    <label className="formLabel">
                        Billing Zip Code:
                        <input
                            className="formInput"
                            name="zip"
                            value={cardFormData.zip}
                            type="text"
                            placeholder="12345"
                            onChange={handleChange}
                            required />
                    </label>
                    <button className="submitButton" type="submit">Submit Subscription Change</button>
                </form>
            )}

            {subscribedButton && isSubscribed && (
                <form className="billing-form" onSubmit={handleSubscriptionCancelSubmit}>
                    <h3>Manage Subscription</h3>

                    <p><strong>Thank you for being a subscribed member!</strong></p>

                    <p>Would you like to cancel your subscription?</p>

                    <p>If so, please complete the below form:</p>

                    <label className="formLabel">
                        Please type the word "CANCEL" to proceed:
                        <input
                            className="formInput"
                            type="text"
                            name="cancel"
                            value={subscriptionFormData.cancel}
                            onChange={handleSubChange}
                            required
                        />
                    </label>
                    <button className="submitButton" type="submit">Submit</button>
                </form>
            )}
        </div>
    );


}

export default Subscription;
