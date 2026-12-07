import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../../context/AuthContext.jsx';
import { getUserByEmail } from '../../services/userService.js';
import { addNewContactMessage } from '../../services/contactMessageService.js';
import { useNavigate } from 'react-router';
import ModalWindow from './common/ModalWindow.jsx';
import { getDate } from  '../../shared/getTodaysDate.js';

function ContactUs({ currentUser, message, setMessage, showModalWindow, setShowModalWindow }) {
    const navigate = useNavigate();
    const { auth } = useContext(AuthContext);

    const [formData, setFormData] = useState({
        id: currentUser || "",
        name: "",
        email: auth?.email || "",
        contactMessage: "",
    });

    useEffect(() => {
        if (!currentUser) {
            navigate('/');
            return;
        }

        const getUserDetails = async () => {
            try {
                if (auth?.email) {
                    const response = await getUserByEmail(auth.email);
                    if (response?.status === 200) {
                        const user = response.data;
                        setFormData((prevData) => ({
                            ...prevData,
                            id: user.id,
                            name: `${user.firstName} ${user.lastName}`,
                            email: user.email,
                        }));
                    }
                }
            } catch{
                setMessage(`Sorry, we're experiencing technical difficulties, ${formData.name}. Please try again later or contact us directly.`);
                setShowModalWindow(true);
            }
        };

        getUserDetails();
    }, [currentUser, auth, navigate]);

    const handleChange = (e) => {
        const value = e.target.value;
        setFormData((prevData) => ({
            ...prevData,
            contactMessage: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage("");

        if (!formData.contactMessage.trim()) {
            setMessage("Please be sure to leave us a message!");
            setShowModalWindow(true);
            return;
        }

        try {
            const response = await addNewContactMessage({
                messageText: formData.contactMessage.trim(),
            });

            if (response?.status === 201) {
                setMessage(`Submitted. Thank you!`);
                setShowModalWindow(true);

                setFormData((prevData) => ({
                    ...prevData,
                    contactMessage: "",
                }));
            }
        } catch{
            setMessage("We're sorry, but we couldn't submit your message. Please try again.");
            setShowModalWindow(true);
        }
    };

    return (
        <div className="main">
            <div className="ContactUs">

                <h1>Contact Us</h1>

                {showModalWindow && (
                    <ModalWindow
                        message={message}
                        onClose={() => setShowModalWindow(false)}>
                    </ModalWindow>
                )}

                <p><strong> Date: </strong>{getDate()}</p>
                <p><strong> Name: </strong>{formData.name}</p>
                <p><strong> Email: </strong>{formData.email}</p>

                <form onSubmit={handleSubmit}>
                    <label className="formLabel">
                        <strong> Message: </strong>


                        <textarea className="textBox"
                            name="contactMessage"
                            value={formData.contactMessage}
                            onChange={handleChange}
                            rows="15"
                            cols="50"
                            placeholder="Please leave your feedback here..."
                        />
                    </label>

                    <button className="submitButton" type="submit">Submit</button>
                </form>
            </div>
        </div>
    );
}

export default ContactUs;