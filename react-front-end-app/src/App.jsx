import { useEffect, useState, useContext } from "react";
import { Routes, Route, Navigate } from "react-router";

import { AuthContext } from "./context/AuthContext.jsx";
import { requestLogout } from "./services/authService.js";
import { removeTokenFromStorage } from "./services/storageService.js";
import { getUserByEmail } from "./services/userService.js";
import { getSubscription } from "./services/subscriptionService.js";

import Home from "./components/common/Home.jsx";
import LoginUser from "./components/authentication/LoginUser.jsx";
import CreateUser from "./components/authentication/CreateUser.jsx";
import UserMood from "./components/user/UserMood.jsx";
import UserDepth from "./components/user/UserDepth.jsx";
import JournalEntryPage from "./components/journal/JournalEntryPage.jsx";
import CalendarPage from "./components/calendar/CalendarPage.jsx";
import ContactUs from "./components/contact/ContactUs.jsx";
import Header from "./components/common/Header.jsx";
import Footer from "./components/common/Footer.jsx";
import JournalReview from "./components/journal/JournalReview.jsx";
import UpdateJournalEntryPage from "./components/journal/updateJournalEntry.jsx";
import Settings from "./components/settings/settings.jsx";
import AccountInformation from "./components/settings/AccountManagement/AccountInformation.jsx";
import AppearanceDisplay from "./components/settings/AppearanceDisplay.jsx";
import SupportLegal from "./components/settings/SupportLegal.jsx";
import SecurityPrivacy from "./components/settings/SecurityPrivacy.jsx";
import AboutUs from "./components/common/AboutUs.jsx";

function App() {
  const { auth, setAuth } = useContext(AuthContext);

  const [currentUser, setCurrentUser] = useState(null);
  const [firstName, setFirstName] = useState("");
  const [moodData, setMoodData] = useState(null);
  const [depthData, setDepthData] = useState(null);
  const [userJournalEntry, setUserJournalEntry] = useState("");
  const [entryMode, setEntryMode] = useState(null);
  const [date, setDate] = useState(new Date());
  const [showModalWindow, setShowModalWindow] = useState(false);
  const [message, setMessage] = useState("");
  const [journalUpdate, setJournalUpdate] = useState([]);
  const [entryData, setEntryData] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [theme, setTheme] = useState("default");
  const [font, setFont] = useState("Georgia");

  useEffect(() => {
    const restoreSession = async () => {
      if (auth?.isAuthenticated && auth?.email && !currentUser) {
        try {
          const userDetailsResponse = await getUserByEmail(auth.email);
          if (userDetailsResponse?.status === 200) {
            const loggedUser = userDetailsResponse.data;
            setCurrentUser(loggedUser.id);
            setFirstName(loggedUser.firstName);
            setTheme(loggedUser.theme);
            setFont(loggedUser.font);

            const subResponse = await getSubscription();
            if (subResponse?.status === 200) {
              setIsSubscribed(subResponse.data.subscribed);
            }
          }
        } catch (error) {
          console.error(error);
        }
      }
    };

    restoreSession();
  }, [auth, currentUser]);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.style.setProperty("--font-selected", font);
  }, [font]);

  const handleLogout = async () => {
    try {
      await requestLogout();
    } catch (error) {
      console.error(error);
    } finally {
      removeTokenFromStorage();
      setAuth({ token: null, email: null, isAuthenticated: false });
      setCurrentUser(null);
      setFirstName("");
      setIsSubscribed(false);
      setJournalUpdate([]);
      setTheme("default");
      setFont("Georgia");
    }
  };

  return (
    <div data-theme={theme}>
      <Header currentUser={currentUser} handleLogout={handleLogout} />

      <Routes>
        <Route path="/" element={
          <Home>
            <LoginUser setIsSubscribed={setIsSubscribed} setCurrentUser={setCurrentUser} firstName={firstName} setFirstName={setFirstName} message={message} setMessage={setMessage} showModalWindow={showModalWindow} setShowModalWindow={setShowModalWindow} setTheme={setTheme} setFont={setFont} />
          </Home>
        } />

        <Route path="/login" element={
          <Home>
            <LoginUser setIsSubscribed={setIsSubscribed} setCurrentUser={setCurrentUser} firstName={firstName} setFirstName={setFirstName} message={message} setMessage={setMessage} showModalWindow={showModalWindow} setShowModalWindow={setShowModalWindow} setTheme={setTheme} setFont={setFont} />
          </Home>
        } />

        <Route path="/create-account" element={
          <Home>
            <CreateUser setIsSubscribed={setIsSubscribed} currentUser={currentUser} setCurrentUser={setCurrentUser} firstName={firstName} setFirstName={setFirstName} message={message} setMessage={setMessage} showModalWindow={showModalWindow} setShowModalWindow={setShowModalWindow} setTheme={setTheme} setFont={setFont} />
          </Home>
        } />

        <Route path="/about-us" element={
          <AboutUs currentUser={currentUser} firstName={firstName} />
        } />

        <Route path="/mood" element={
          <UserMood setIsSubscribed={setIsSubscribed} currentUser={currentUser} moodData={moodData} setMoodData={setMoodData} firstName={firstName} message={message} setMessage={setMessage} showModalWindow={showModalWindow} setShowModalWindow={setShowModalWindow} />
        } />

        <Route path="/depth" element={
          <UserDepth setIsSubscribed={setIsSubscribed} currentUser={currentUser} moodData={moodData} depthData={depthData} setDepthData={setDepthData} firstName={firstName} message={message} setMessage={setMessage} showModalWindow={showModalWindow} setShowModalWindow={setShowModalWindow} setJournalUpdate={setJournalUpdate} />
        } />

        <Route path="/contact-us" element={
          <ContactUs currentUser={currentUser} message={message} setMessage={setMessage} showModalWindow={showModalWindow} setShowModalWindow={setShowModalWindow} />
        } />

        <Route path="/journal-entry" element={
          <JournalEntryPage setIsSubscribed={setIsSubscribed} currentUser={currentUser} moodData={moodData} setMoodData={setMoodData} depthData={depthData} setDepthData={setDepthData} userJournalEntry={userJournalEntry} setUserJournalEntry={setUserJournalEntry} entryMode={entryMode} setEntryMode={setEntryMode} firstName={firstName} message={message} setMessage={setMessage} showModalWindow={showModalWindow} setShowModalWindow={setShowModalWindow} setJournalUpdate={setJournalUpdate} />
        } />

        <Route path="/calendar" element={
          <CalendarPage isSubscribed={isSubscribed} setIsSubscribed={setIsSubscribed} currentUser={currentUser} date={date} setDate={setDate} firstName={firstName} message={message} setMessage={setMessage} showModalWindow={showModalWindow} setShowModalWindow={setShowModalWindow} journalUpdate={journalUpdate} setJournalUpdate={setJournalUpdate} entryData={entryData} setEntryData={setEntryData} />
        } />

        <Route path="/journal-review" element={
          <JournalReview isSubscribed={isSubscribed} setIsSubscribed={setIsSubscribed} currentUser={currentUser} date={date} firstName={firstName} journalUpdate={journalUpdate} setJournalUpdate={setJournalUpdate} setEntryData={setEntryData} setShowModalWindow={setShowModalWindow} />
        } />

        <Route path="/edit-entry" element={
          <UpdateJournalEntryPage setIsSubscribed={setIsSubscribed} currentUser={currentUser} setUserJournalEntry={setUserJournalEntry} entryMode={entryMode} setEntryMode={setEntryMode} firstName={firstName} message={message} setMessage={setMessage} showModalWindow={showModalWindow} entryData={entryData} setShowModalWindow={setShowModalWindow} setJournalUpdate={setJournalUpdate} />
        } />

        <Route path="/settings" element={
          <Settings currentUser={currentUser} />
        } >

          <Route index element={<Navigate to="account-information" replace />} />

          <Route path="account-information" element={
            <AccountInformation isSubscribed={isSubscribed} setIsSubscribed={setIsSubscribed} currentUser={currentUser} setCurrentUser={setCurrentUser} firstName={firstName} setFirstName={setFirstName} message={message} setMessage={setMessage} showModalWindow={showModalWindow} setShowModalWindow={setShowModalWindow} setJournalUpdate={setJournalUpdate} />
          } />

          <Route path="appearance-display" element={
            <AppearanceDisplay setIsSubscribed={setIsSubscribed} currentUser={currentUser} theme={theme} setTheme={setTheme} font={font} setFont={setFont} />
          } />

          <Route path="support" element={
            <SupportLegal />
          } />

          <Route path="security" element={
            <SecurityPrivacy currentUser={currentUser} setCurrentUser={setCurrentUser} message={message} setMessage={setMessage} showModalWindow={showModalWindow} setShowModalWindow={setShowModalWindow} />
          } />
        </Route>
      </Routes>
      <Footer />
    </div >
  );
}

export default App;
