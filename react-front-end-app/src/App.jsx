import { useEffect, useState, useContext } from "react";
import { Routes, Route, Navigate } from "react-router";

import { AuthContext } from "./context/AuthContext.jsx";
import { requestLogout } from "./services/authService.js";
import { removeTokenFromStorage } from "./services/storageService.js";
import { getUserByEmail } from "./services/userService.js";
import { getSubscription } from "./services/subscriptionService.js";

import Home from "@components/pages/Home.jsx";
import LoginUser from "@components/pages/authentication/LoginUser.jsx";
import CreateUser from "@components/pages/authentication/CreateUser.jsx";
import UserMood from "@components/pages/user/UserMood.jsx";
import UserDepth from "@components/pages/user/UserDepth.jsx";
import JournalEntryPage from "@components/pages/journal/JournalEntryPage.jsx";
import CalendarPage from "@components/pages/calendar/CalendarPage.jsx";
import ContactUs from "@components/pages/ContactUs.jsx";
import Header from "@components/layout/Header.jsx";
import Footer from "@components/layout/Footer.jsx";
import JournalReview from "@components/pages/journal/JournalReview.jsx";
import UpdateJournalEntryPage from "@components/pages/journal/updateJournalEntry.jsx";
import Settings from "@components/pages/settings.jsx";
import AccountInformation from "@components/pages/accountManagement/AccountInformation.jsx";
import AppearanceDisplay from "@components/pages/AppearanceDisplay.jsx";
import SupportLegal from "@components/pages/SupportLegal.jsx";
import SecurityPrivacy from "@components/pages/SecurityPrivacy.jsx";
import AboutUs from "@components/pages/AboutUs.jsx";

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
  const [showGuideModal, setShowGuideModal] = useState(false);
  const [message, setMessage] = useState("");
  const [journalUpdate, setJournalUpdate] = useState([]);
  const [entryData, setEntryData] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "default");
  const [font, setFont] = useState(localStorage.getItem("font") || "Georgia");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.style.setProperty("--font-selected", font);
  }, [font]);

  const handleLogout = async () => {
    try {
      await requestLogout();
    } catch{
      //application will still log out user even if server logout fails.
    } finally {
      removeTokenFromStorage();
      setAuth({ token: null, email: null, isAuthenticated: false });
      setCurrentUser(null);
      setFirstName("");
      setIsSubscribed(false);
      setJournalUpdate([]);
      setTheme("default");
      setFont("Georgia");
      setShowGuideModal(false);
    }
  };

  return (
    <div data-theme={theme}>
      <Header currentUser={currentUser} handleLogout={handleLogout} />

      <Routes>
        <Route path="/" element={
          <Home currentUser={currentUser} firstName={firstName}>
            <LoginUser setIsSubscribed={setIsSubscribed} setCurrentUser={setCurrentUser} firstName={firstName} setFirstName={setFirstName} message={message} setMessage={setMessage} showModalWindow={showModalWindow} setShowModalWindow={setShowModalWindow} setTheme={setTheme} setFont={setFont} />
          </Home>
        } />

        <Route path="/login" element={
          <Home currentUser={currentUser} firstName={firstName}>
            <LoginUser setIsSubscribed={setIsSubscribed} setCurrentUser={setCurrentUser} firstName={firstName} setFirstName={setFirstName} message={message} setMessage={setMessage} showModalWindow={showModalWindow} setShowModalWindow={setShowModalWindow} setTheme={setTheme} setFont={setFont} />
          </Home>
        } />

        <Route path="/create-account" element={
          <Home currentUser={currentUser} firstName={firstName}>
            <CreateUser setIsSubscribed={setIsSubscribed} currentUser={currentUser} setCurrentUser={setCurrentUser} firstName={firstName} setFirstName={setFirstName} message={message} setMessage={setMessage} showModalWindow={showModalWindow} setShowModalWindow={setShowModalWindow} setTheme={setTheme} setFont={setFont} setShowGuideModal={setShowGuideModal} />
          </Home>
        } />

        <Route path="/about-us" element={
          <AboutUs currentUser={currentUser} firstName={firstName} />
        } />

        <Route path="/mood" element={
          <UserMood setIsSubscribed={setIsSubscribed} currentUser={currentUser} moodData={moodData} setMoodData={setMoodData} firstName={firstName} message={message} setMessage={setMessage} showModalWindow={showModalWindow} setShowModalWindow={setShowModalWindow} showGuideModal={showGuideModal} setShowGuideModal={setShowGuideModal} />
        } />

        <Route path="/depth" element={
          <UserDepth setIsSubscribed={setIsSubscribed} currentUser={currentUser} moodData={moodData} depthData={depthData} setDepthData={setDepthData} firstName={firstName} message={message} setMessage={setMessage} showModalWindow={showModalWindow} setShowModalWindow={setShowModalWindow} setJournalUpdate={setJournalUpdate} />
        } />

        <Route path="/contact-us" element={
          <ContactUs currentUser={currentUser} message={message} setMessage={setMessage} showModalWindow={showModalWindow} setShowModalWindow={setShowModalWindow} />
        } />

        <Route path="/journal-entry" element={
          <JournalEntryPage isSubscribed={isSubscribed} currentUser={currentUser} moodData={moodData} setMoodData={setMoodData} depthData={depthData} setDepthData={setDepthData} userJournalEntry={userJournalEntry} setUserJournalEntry={setUserJournalEntry} entryMode={entryMode} setEntryMode={setEntryMode} firstName={firstName} message={message} setMessage={setMessage} showModalWindow={showModalWindow} setShowModalWindow={setShowModalWindow} setJournalUpdate={setJournalUpdate} />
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
            <AppearanceDisplay currentUser={currentUser} theme={theme} setTheme={setTheme} font={font} setFont={setFont} setMessage={setMessage} message = {message} setShowModalWindow={setShowModalWindow} showModalWindow={showModalWindow} />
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
