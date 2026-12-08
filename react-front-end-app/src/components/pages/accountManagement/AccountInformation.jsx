import { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router';
import ModalWindow from '../common/ModalWindow.jsx';
import { AuthContext } from '../../../context/AuthContext.jsx';
import { getUserById, updateUser } from '../../../services/userService.js';
import { setTokenInStorage, setEmailInStorage } from '../../../services/storageService.js';
import Subscription from './Subscription.jsx';
import AccountDeletion from './AccountDeletion.jsx';
import { CREATE_USER_FIELDS } from '../../../shared/userGlobals.js';
import '../../../styles/settings.css';

function AccountInformation({ isSubscribed, setIsSubscribed, currentUser, setCurrentUser, firstName, setFirstName, message, setMessage, showModalWindow, setShowModalWindow, setJournalUpdate }) {
    const navigate = useNavigate();
    const { auth, setAuth } = useContext(AuthContext);

    let [formData, setFormData] = useState({
        userFirst: "",
        userLast: "",
        userEmail: "",
    });

    const [originalData, setOriginalData] = useState({
        userFirst: "",
        userLast: "",
        userEmail: "",
    });

    useEffect(() => {
        if (!currentUser) {
            navigate('/');
            return;
        }

        const getUserInfo = async () => {
            try {
                const response = await getUserById(currentUser);
                if (response?.status === 200) {
                    const user = response.data;
                    const loadedData = {
                        userFirst: user.firstName,
                        userLast: user.lastName,
                        userEmail: user.email,
                    };
                    setFormData(loadedData);
                    setOriginalData(loadedData);
                }
            } catch {
                setMessage(`Something went wrong on our end. Please take a breath and try again in a moment.`);
                setShowModalWindow(true);
            }
        };

        getUserInfo();
    }, [currentUser, navigate]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage("");
        //check for any empty required fields and provide an error message to the user. 
        if (!formData.userFirst || !formData.userLast || !formData.userEmail) {
            setMessage("Please re-populate all of your account information.");
            setShowModalWindow(true);
            return;
        }

        const userFirstNameTrim = formData.userFirst.trim();
        const capitalizedFirstName = userFirstNameTrim.charAt(0).toUpperCase() + userFirstNameTrim.slice(1).toLowerCase();
        const userLastNameTrim = formData.userLast.trim();
        const capitalizedLastName = userLastNameTrim.charAt(0).toUpperCase() + userLastNameTrim.slice(1).toLowerCase();
        const updatedEmail = formData.userEmail.trim();

        //Check if data has changed at all, if not tell user no information wil change.
        if (
            capitalizedFirstName === originalData.userFirst &&
            capitalizedLastName === originalData.userLast &&
            updatedEmail === originalData.userEmail
        ) {
            setMessage(`No changes were made. We'll keep your account information as-is, ${firstName}!`);
            setShowModalWindow(true);
            return;
        }

        try {
            //ensure user information is updated  for backend use
            const response = await updateUser(currentUser, {
                firstName: capitalizedFirstName,
                lastName: capitalizedLastName,
                email: updatedEmail,
            });

            if (response?.status === 200) {
                const updatedUser = response.data;
                setFirstName(updatedUser.firstName);
                setEmailInStorage(updatedUser.email);
                setOriginalData({
                    userFirst: updatedUser.firstName,
                    userLast: updatedUser.lastName,
                    userEmail: updatedUser.email,
                });

                if (updatedUser.token) {
                    setTokenInStorage(updatedUser.token);
                    setAuth({ token: updatedUser.token, email: updatedUser.email, isAuthenticated: true });
                } else {
                    setAuth({ ...auth, email: updatedUser.email });
                }

                setMessage(`Update Successful, ${updatedUser.firstName}!`);
                setShowModalWindow(true);
            }
        } catch {
            setMessage("Sorry, this email address is already in use by another user. Please try another email address.");
            setShowModalWindow(true);
            setFormData({
                userFirst: formData.userFirst,
                userLast: formData.userLast,
                userEmail: "" });
        }
    }
    //allow user to update account information, subscribe, and/or delete account
    return (
        <div className="main">

            {showModalWindow && (
                <ModalWindow
                    message={message}
                    onClose={() => setShowModalWindow(false)}>
                </ModalWindow>
            )}

            <form onSubmit={handleSubmit}>

                <h3> Account Information </h3>
                <p> Please feel free to update your personal information:</p>

                {CREATE_USER_FIELDS.slice(0, 3).map((field) => (
                    <label className="formLabel" key={field.name}>
                        {field.label}
                        <input
                            className="formInput"
                            type={field.type}
                            name={field.name}
                            value={formData[field.name]}
                            onChange={handleChange}
                        />
                    </label>))}

                <button className="submitButton" type="submit">Save Changes</button>
            </form>
            <Subscription isSubscribed={isSubscribed} setIsSubscribed={setIsSubscribed} currentUser={currentUser} firstName={firstName} setMessage={setMessage} setShowModalWindow={setShowModalWindow} />
            <AccountDeletion currentUser={currentUser} setCurrentUser={setCurrentUser} firstName={firstName} setMessage={setMessage} setShowModalWindow={setShowModalWindow} setJournalUpdate={setJournalUpdate} />
        </div >
    );
}

export default AccountInformation;
