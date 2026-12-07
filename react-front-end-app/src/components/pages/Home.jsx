import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';

function Home({ children, currentUser, firstName }) {
  const navigate = useNavigate();
  const [user, setUser] = useState(false);

  useEffect(() => {
    if (!currentUser) {
      setUser(false);
    } else {
      setUser(true);
    }
  }, [currentUser]);

  return (
    <div className="main">
      <section>
        <h3 id="OneLiner">Welcome to Your Safe Haven.</h3>
        <p id="introText">
          Onyx Reflection is a secure, private space designed to help you
          process your thoughts, cultivate gratitude, and find clarity.
          Whether you are unpacking a busy day or setting intentions for
          tomorrow, your words stay entirely yours. Take a deep breath,
          log in, and begin your journey inward.
        </p>
      </section>
      {user ? (
        <div className="user-greeting">
          <p>Welcome back, {firstName}!</p>
          <div>
            <button className="generalButton" onClick={() => navigate('/mood')}>
              Journal Now
            </button>
            <button className="generalButton" onClick={() => navigate('/calendar')}>
              View My Calendar
            </button>
          </div>
        </div>
      ) : children}
    </div>
  );
}

export default Home;