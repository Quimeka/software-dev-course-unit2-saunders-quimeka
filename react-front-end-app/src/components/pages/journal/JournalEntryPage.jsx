import { useState, useEffect } from 'react';
import { MOOD_PROMPTS } from '../../../shared/userGlobals.js';
import { useNavigate } from 'react-router';
import SubmitGoBack from '../common/SubmitGoBack.jsx';
import ModalWindow from '../common/ModalWindow.jsx';
import { addNewJournalEntry, getAllJournalEntries } from '../../../services/journalService.js';
import setText from '../../../shared/setTextForEntries.js';
import { getDate } from '../../../shared/getTodaysDate.js';

function JournalEntryPage({ currentUser, userJournalEntry, setUserJournalEntry, moodData, setMoodData, depthData, setDepthData, firstName, message, setMessage, showModalWindow, setShowModalWindow, setJournalUpdate, isSubscribed }) {
    const navigate = useNavigate();
    const [entryMode, setEntryMode] = useState(null);
    const [promptSetIndex, setPromptSetIndex] = useState(0);

    //establish prop for prompts
    const [promptAnswers, setPromptAnswers] = useState(
        {
        q1: "",
        q2: "",
        q3: "",
        q4: ""
    });

    useEffect(() => {
        if (!currentUser) {
            navigate('/');
            return;
        }
    }, [currentUser, navigate]);

    // Reset to the first prompt set whenever the selected mood changes
    useEffect(() => {
        setPromptSetIndex(0);
    }, [moodData]);

    const handleJournalTypeChange = (e) => {
        setUserJournalEntry(e.target.value);
    };

    const handlePromptChange = (key, value) => {
        setPromptAnswers(prevData => ({
            ...prevData,
            [key]: value
        }));
    };

    const handlePromptShuffle = () => {
        const promptSets = MOOD_PROMPTS[moodData] || [];
        if (promptSets.length > 1) {
            if (promptSetIndex + 1 < promptSets.length) {
                setPromptSetIndex(promptSetIndex + 1);
            } else {
                setPromptSetIndex(0);
            }
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage("");
        let finalEntry = "";

        if (depthData === "1") {
            if (!userJournalEntry.trim()) {
                setMessage(`Your entry is still blank - capture a few thoughts whenever you're ready, ${firstName}`);
                setShowModalWindow(true);
                return;
            }
            finalEntry = userJournalEntry;

        } else if (depthData === "2") {
            //clean up responses and combine into string for database entry.
            const prompt1Clean = (promptAnswers.q1 || "").trim();
            const prompt2Clean = (promptAnswers.q2 || "").trim();
            const prompt3Clean = (promptAnswers.q3 || "").trim();
            const prompt4Clean = (promptAnswers.q4 || "").trim();

            if (!prompt1Clean && !prompt2Clean && !prompt3Clean && !prompt4Clean) {
                setMessage(`Please answer at least one prompt before saving, ${firstName}.`);
                setShowModalWindow(true);
                return;
            }

            finalEntry = [
                promptsForToday[0],
                prompt1Clean || "No answer provided.",
                promptsForToday[1],
                prompt2Clean || "No answer provided.",
                promptsForToday[2],
                prompt3Clean || "No answer provided.",
                promptsForToday[3],
                prompt4Clean || "No answer provided."
            ].join("\n---\n");
        }

        try {
            const today = new Date().toLocaleDateString('en-CA');
            const response = await addNewJournalEntry({
                entryText: finalEntry,
                mood: moodData,
                depth: depthData,
                entryDate: today,
            });

            if (response?.status === 201) {
                const allJournalEntriesResponse = await getAllJournalEntries();
                if (allJournalEntriesResponse?.status === 200) {
                    setJournalUpdate(allJournalEntriesResponse.data);
                }

                //clear global props
                setUserJournalEntry("");
                setDepthData(null);
                setMoodData(null);
                setPromptSetIndex(0);
                setPromptAnswers({
                    q1: "",
                    q2: "",
                    q3: "",
                    q4: ""
                });

                navigate('/calendar');
            }
        } catch {
            setMessage("We're sorry, but we couldn't save your journal entry. Please try again.");
            setShowModalWindow(true);
        }
    };

    const formattedDateDisplay = getDate();

    const todayMoodDisplay = setText("mood", moodData);
    const todayDepthDisplay = setText("depth", depthData);

    const totalPromptSets = MOOD_PROMPTS[moodData]?.length || 0;
    const promptsForToday = MOOD_PROMPTS[moodData]?.[promptSetIndex] || [];

    //populate journal form with user input; provide form based on depth.
    return (
        <div className="main">
            <div className="JournalEntry">
                <h2>Welcome, {firstName}!</h2>
                <p><strong>Your Space Today: </strong>{todayMoodDisplay}</p>
                <p><strong>Your Reflection Style: </strong>{todayDepthDisplay}</p>

                <p><strong>Date:</strong> {formattedDateDisplay}</p>

                {showModalWindow && (
                    <ModalWindow
                        message={message}
                        onClose={() => setShowModalWindow(false)}>
                    </ModalWindow>
                )}

                <form onSubmit={handleSubmit}>
                    <button className="journalButton" type="button" onClick={() => setEntryMode(entryMode === depthData ? null : depthData)}>
                        {depthData === "1" ? "Start Free Writing" : "View My Prompts"}
                    </button>

                    {entryMode === "1" && (
                        <div className="PromptGroup">
                            <textarea
                                className="textBox"
                                name="userJournalEntry"
                                value={userJournalEntry}
                                onChange={handleJournalTypeChange}
                                rows="14"
                                cols="70"
                                placeholder="Begin whenever you're ready..."
                            />
                        </div>
                    )}

                    {entryMode === "2" && promptsForToday.length > 0 && (
                        <div className="PromptGroup">
                            {isSubscribed && (
                                <div className="shuffleButton">
                                    <button
                                        className="journalButton"
                                        type="button"
                                        onClick={handlePromptShuffle}
                                    >
                                        Shuffle Prompts
                                    </button>
                                </div>
                            )}

                            {promptsForToday.map((prompt, index) => {
                                const key = `q${index + 1}`;
                                return (
                                    <div key={key} id={key}>
                                        <label className="promptLabel"><strong>{index + 1}. {prompt}</strong></label>
                                        <textarea
                                            className="textBox"
                                            value={promptAnswers[key] || ""}
                                            onChange={(e) => handlePromptChange(key, e.target.value)}
                                            rows="10"
                                            cols="50" />
                                    </div>
                                );
                            })}
                        </div>
                    )}

                    <SubmitGoBack />
                </form>
            </div >
        </div >
    );
}

export default JournalEntryPage;
