import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { updatePassword } from '../../services/userService.js';
import ModalWindow from './common/ModalWindow.jsx';
import '../../styles/settings.css';

function SecurityPrivacy({ currentUser, message, setMessage, showModalWindow, setShowModalWindow }) {
    const navigate = useNavigate();

    let [formData, setFormData] = useState({
        userPassword: "",
        userNewPassword: "",
        userNewPassword2: ""

    });

    useEffect(() => {
        if (!currentUser) {
            navigate('/');
            return;
        }
    }, [currentUser, navigate]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    };
    //confirm user by requiring current password, ensure user knows what the new password is by requiring two entries. 
    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage("");

        const currentInputPw = formData.userPassword || "";
        const newPw1 = formData.userNewPassword || "";
        const newPw2 = formData.userNewPassword2 || "";

        if (!currentInputPw.trim() || !newPw1.trim() || !newPw2.trim()) {
            setMessage("Please fill in all fields to update your password.");
            setShowModalWindow(true);
            return;
        }

        if (newPw1.trim() !== newPw2.trim()) {
            setMessage("New password does not match. Please try again.");
            setShowModalWindow(true);
            setFormData({ userPassword: currentInputPw, userNewPassword: "", userNewPassword2: "" });
            return;
        }

        const isPasswordValid = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/.test(newPw2.trim());
        if (!isPasswordValid) {
            setMessage("Password must be at least 8 characters long and include an uppercase letter, a lowercase letter, and a number.");
            setShowModalWindow(true);
            setFormData({ userPassword: currentInputPw, userNewPassword: "", userNewPassword2: "" });
            return;
        }

        try {
            const response = await updatePassword(currentUser, {
                currentPassword: currentInputPw.trim(),
                newPassword: newPw2.trim(),
            });

            if (response?.status === 204) {
                setFormData({ userPassword: "", userNewPassword: "", userNewPassword2: "" });
                setMessage("Password successfully updated!");
                setShowModalWindow(true);
            }
        } catch (error) {
            setMessage("Sorry, the current password was incorrect. Please try again.");
            setShowModalWindow(true);
            setFormData({ userPassword: "", userNewPassword: newPw1, userNewPassword2: newPw2 });
        }
    };

    //display password reset form; will work to implement two-factor authentication in unit 2.
    return (
        <div className="main">

            {showModalWindow && (
                <ModalWindow
                    message={message}
                    onClose={() => setShowModalWindow(false)}>
                </ModalWindow>
            )}

            <h3> Security & Privacy</h3>

            <h4>Password Management </h4>

            <form onSubmit={handleSubmit}>
                <label className="formLabel">
                    Current Password:
                    <input
                        className="formInput"
                        type="password"
                        name="userPassword"
                        value={formData.userPassword}
                        onChange={handleChange}
                    />
                </label>

                <label className="formLabel">
                    New Password:
                    <input
                        className="formInput"
                        type="password"
                        name="userNewPassword"
                        value={formData.userNewPassword}
                        onChange={handleChange}
                    />
                </label>

                <label className="formLabel">
                    New Password Confirmation:
                    <input
                        className="formInput"
                        type="password"
                        name="userNewPassword2"
                        value={formData.userNewPassword2}
                        onChange={handleChange}
                    />
                </label>

                <button className="submitButton" type="submit">Submit</button>
            </form>

        </div>
    );

}
export default SecurityPrivacy;
