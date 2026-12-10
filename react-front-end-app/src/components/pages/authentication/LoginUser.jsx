import { useState, useContext } from 'react';
import { getUserByEmail } from '../../../services/userService.js';
import { getSubscription } from '../../../services/subscriptionService.js';
import { AuthContext } from '../../../context/AuthContext.jsx';
import { requestLogin } from '../../../services/authService.js';
import { setTokenInStorage, setEmailInStorage } from '../../../services/storageService.js';
import { useNavigate, Link } from 'react-router';
import ModalWindow from '../common/ModalWindow.jsx';

function LoginUser({ setIsSubscribed, setCurrentUser, setFirstName, message, setMessage, showModalWindow, setShowModalWindow, setTheme, setFont }) {
    const navigate = useNavigate();
    const { setAuth } = useContext(AuthContext);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const [formData, setFormData] = useState({
        userEmail: "",
        userPassword: "",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        //check user email input and provide an error message to the user. 
        if (!formData.userEmail) {
            setMessage("We'll need your email address before continuing.");
            setShowModalWindow(true);
            return;
        }

        //check user password input and provide an error message to the user. 
        if (!formData.userPassword) {
            setMessage("Don't forget to enter your password before signing in.");
            setShowModalWindow(true);
            return;
        }

        //check for valid email address
        const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.userEmail.trim());

        if (!isEmailValid) {
            setMessage("We'll need your email address to be corrected before continuing.");
            setShowModalWindow(true);
            return;

        }

        //check for login credentials and provide an error message to the user. 
        setIsSubmitting(true);
        try {
            const email = formData.userEmail.trim();
            const response = await requestLogin({
                email: email,
                password: formData.userPassword,
            });

            if (response?.status === 200) {
                const { token } = response.data;
                setTokenInStorage(token);
                setEmailInStorage(email);
                setAuth({ token, email, isAuthenticated: true });

                const userDetailsResponse = await getUserByEmail(email);
                if (userDetailsResponse?.status === 200) {
                    const loggedUser = userDetailsResponse.data;

                    //fetch subscription status for the logged-in user
                    const subscriptionResponse = await getSubscription();
                    const userSubscriptionData = subscriptionResponse.data;



                    //log in the user, set prop values for application use. 
                    setCurrentUser(loggedUser.id);
                    setTheme(loggedUser.theme);
                    setFont(loggedUser.font);
                    setIsSubscribed(userSubscriptionData.subscribed);
                    const userFirstName = loggedUser.firstName;
                    setFirstName(userFirstName);
                    navigate('/mood')
                    setMessage(`Welcome back, ${userFirstName}!`);
                    setShowModalWindow(true);

                    setFormData({
                        userEmail: "",
                        userPassword: "",
                    });
                }
            }
        } catch {
            setMessage("Those sign-in details didn't match our records. Take a moment to double-check and try again..");
            setShowModalWindow(true);
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <div className="LoginUser">
            <h3>Log In</h3>

            {showModalWindow && (
                <ModalWindow
                    message={message}
                    onClose={() => setShowModalWindow(false)}>
                </ModalWindow>
            )}

            <form onSubmit={handleSubmit}>
                <label className="formLabel">
                    Email:
                    <input
                        className="formInput"
                        type="email"
                        name="userEmail"
                        value={formData.userEmail}
                        onChange={handleChange}
                    />
                </label>

                <label className="formLabel">
                    Password:
                    <input
                        className="formInput"
                        type="password"
                        name="userPassword"
                        value={formData.userPassword}
                        onChange={handleChange}
                    />
                </label>

                <button className="submitButton" type="submit" disabled={isSubmitting}>
                    {isSubmitting ? "Signing In..." : "Sign In"}
                </button>
            </form>

            <p>Don't have an account? <Link className="link" to="/create-account">Register now!</Link></p>
        </div>
    );
}

export default LoginUser;