import { useEffect } from 'react';
import { useNavigate } from 'react-router';
import SubmitGoBack from '../common/SubmitGoBack.jsx';
import ModalWindow from '../common/ModalWindow.jsx';
import { MOOD_OPTIONS } from '../../../shared/userGlobals.js';

function UserMood({ currentUser, moodData, setMoodData, firstName, message, setMessage, showModalWindow, setShowModalWindow, showGuideModal, setShowGuideModal }) {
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
        {showGuideModal && (
          <div className="modal-overlay" onClick={() => setShowGuideModal(false)}>
            <div className="modal-box" onClick={(e) => e.stopPropagation()}>
              <h3>Welcome to Onyx Reflections, {firstName}!</h3>
              <p>Here is how to get started:</p>
              <ul style={{ textAlign: 'left', lineHeight: '1.6' }}>
                <li><strong>Check in with your mood:</strong> Pick the option that best matches your current headspace.</li>
                <li><strong>Choose your reflection style:</strong> Free write on a blank canvas, answer gentle prompts, or log a quick mood check-in only.</li>
                <li><strong>Track & revisit on your calendar:</strong> Every entry color-codes your calendar so you can spot patterns and click any day to review or edit past sessions.</li>
              </ul>
              <button className="closeButton" type="button" onClick={() => setShowGuideModal(false)}>
                Got It, Let's Start
              </button>
            </div>
          </div>
        )}

        {showModalWindow && (
          <ModalWindow
            message={message}
            onClose={() => setShowModalWindow(false)}>
          </ModalWindow>
        )}

        <form className="form" onSubmit={handleSubmit}>

          <h3 id="moodLine" >How is your energy and headspace feeling right now, {firstName}?</h3>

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