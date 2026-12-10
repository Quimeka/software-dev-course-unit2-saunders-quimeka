import { useState, useContext } from 'react';
import { AuthContext } from '../../../context/AuthContext.jsx';
import { requestRegistration, requestLogin } from '../../../services/authService.js';
import { setTokenInStorage, setEmailInStorage } from '../../../services/storageService.js';
import { useNavigate, Link } from 'react-router';
import ModalWindow from '../common/ModalWindow.jsx';
import { CREATE_USER_FIELDS } from '../../../shared/userGlobals.js';

export default function CreateUser({ setCurrentUser, setFirstName, message, setMessage, showModalWindow, setShowModalWindow }) {
  const navigate = useNavigate();
  const { setAuth } = useContext(AuthContext);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    userFirst: "",
    userLast: "",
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
    setMessage("");
    //check for any empty required fields and provide an error message to the user. 
    if (!formData.userFirst.trim() || !formData.userLast.trim() || !formData.userEmail.trim() || !formData.userPassword.trim()) {
      setMessage("Please fill out all fields.");
      setShowModalWindow(true);
      return;
    }

    const isFirstNameValid = /^[A-Za-z]{2,}$/.test(formData.userFirst.trim());
    const isLastNameValid = /^[A-Za-z]{2,}$/.test(formData.userLast.trim());

    if (!isFirstNameValid && isLastNameValid) {
      setMessage("Please enter a valid first name");
      setShowModalWindow(true);
      setFormData({ userFirst: "", userLast: formData.userLast, userEmail: formData.userEmail, userPassword: "" });
      return;

    }

    if (!isLastNameValid && isFirstNameValid) {
      setMessage("Please  enter a valid last name.");
      setShowModalWindow(true);
      setFormData({ userFirst: formData.userFirst, userLast: "", userEmail: formData.userEmail, userPassword: "" });
      return;
    }
    if (!isFirstNameValid && !isLastNameValid) {
      setMessage("Please  enter a valid first and last name.");
      setShowModalWindow(true);
      setFormData({ userFirst: "", userLast: "", userEmail: formData.userEmail, userPassword: "" });
      return;
    }

    const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.userEmail.trim());

    if (!isEmailValid) {
      setMessage("Please  enter a valid email address.");
      setShowModalWindow(true);
      setFormData({ userFirst: formData.userFirst, userLast: formData.userLast, userEmail: "", userPassword: "" });
      return;
    }

    //check for valid password for security purposes.
    const isPasswordValid = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/.test(formData.userPassword.trim());

    if (!isPasswordValid) {
      setMessage("Password must be at least 8 characters long and include an uppercase letter, a lowercase letter, and a number.");
      setShowModalWindow(true);
      setFormData({ userFirst: formData.userFirst, userLast: formData.userLast, userEmail: formData.userEmail, userPassword: "" });
      return;
    }

    //create new user account, set prop values for application use. 
    const userFirstNameTrim = formData.userFirst.trim();
    const capitalizedFirstName = userFirstNameTrim.charAt(0).toUpperCase() + userFirstNameTrim.slice(1).toLowerCase();
    const userLastNameTrim = formData.userLast.trim();
    const capitalizedLastName = userLastNameTrim.charAt(0).toUpperCase() + userLastNameTrim.slice(1).toLowerCase();
    const email = formData.userEmail.trim();
    const password = formData.userPassword.trim();

    setIsSubmitting(true);
    try {
      const registerResponse = await requestRegistration({
        firstName: capitalizedFirstName,
        lastName: capitalizedLastName,
        email: email,
        password: password,
      });

      if (registerResponse?.status === 201) {
        const newUserCreated = registerResponse.data;

        const loginResponse = await requestLogin({
          email: email,
          password: password,
        });

        if (loginResponse?.status === 200) {
          const { token } = loginResponse.data;
          setTokenInStorage(token);
          setEmailInStorage(email);
          setAuth({ token, email, isAuthenticated: true });

          setCurrentUser(newUserCreated.id);
          setFirstName(capitalizedFirstName);
          setMessage(`Welcome to the Onyx Reflections community, ${capitalizedFirstName}!`);
          navigate('/mood')
          setShowModalWindow(true);
          setFormData({ userFirst: "", userLast: "", userEmail: "", userPassword: "" });
        }
      }
    } catch {
      setMessage("Sorry, this email address is already in use by another user. Please try another email address.");
      setShowModalWindow(true);
      setFormData({ userFirst: formData.userFirst, userLast: formData.userLast, userEmail: "", userPassword: "" });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="CreateUser">
      <h3>Welcome to Onyx Reflections!</h3>

      {showModalWindow && (
        <ModalWindow
          message={message}
          onClose={() => setShowModalWindow(false)}>
        </ModalWindow>
      )}

      <form onSubmit={handleSubmit}>

        {CREATE_USER_FIELDS.map((field) => (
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

        <button className="submitButton" type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Creating Account..." : "Create Account"}
        </button>
      </form>


      <p>Already have an account? <Link className="link" to="/Login">Log in </Link></p>
    </div>
  );
}