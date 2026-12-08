import { useEffect } from 'react';
import { useNavigate } from 'react-router';
import SubmitGoBack from '../common/SubmitGoBack.jsx';
import ModalWindow from '../common/ModalWindow.jsx';
import { MOOD_OPTIONS } from '../../../shared/userGlobals.js';

function UserMood({ currentUser, moodData, setMoodData, firstName, message, setMessage, showModalWindow, setShowModalWindow }) {
  const navigate = useNavigate();

  useEffect(() => {
    if (!currentUser) {
      navigate('/');
      return;
    }
  }, [currentUser, navigate]);

  useEffect(() => {
    setMoodData(null);
  }, [setMoodData]);

  const handleChange = (e) => {
    const chosenMood = e.target.value;
    setMoodData(chosenMood);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    //check user input and provide an error message to the user. 
    if (!moodData) {
      setMessage(`Take a moment to choose whichever option best reflects how you're feeling right now, ${firstName}.`)
      setShowModalWindow(true);
      return;
    }
    navigate('/depth');
  };

  //display mood options to user and process input via submittal.
  return (
    <div className="main">
      <div className="UserMood">

        {showModalWindow && (
          <ModalWindow
            message={message}
            onClose={() => setShowModalWindow(false)}>
          </ModalWindow>
        )}

        <form className="form" onSubmit={handleSubmit}>

          <h3 id="moodLine" >How would you rate your overall emotional state right now, {firstName}?</h3>

          {MOOD_OPTIONS.map((mood) => (
            <label key={mood.value} className="formLabel">
              <input
                className="radioButton"
                type="radio"
                name="userMood"
                value={mood.value}
                checked={moodData === mood.value}
                onChange={handleChange}
              />
              <span> {mood.moodLabel}</span>
              <p className="ButtonDescription">
                {mood.description}
              </p>
            </label>
          ))}

          <SubmitGoBack resetInput={() => setMoodData(null)} />
        </form>
      </div>
    </div>
  );
}

export default UserMood;