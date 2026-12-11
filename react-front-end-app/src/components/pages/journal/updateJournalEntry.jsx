import { useState, useEffect } from 'react';
import { MOOD_PROMPTS } from '../../../shared/userGlobals.js';
import { useNavigate } from 'react-router';
import SubmitGoBack from '../common/SubmitGoBack.jsx';
import ModalWindow from '../common/ModalWindow.jsx';
import { updateJournalEntry, getAllJournalEntries } from '../../../services/journalService.js';
import setText, { parseJournalLines} from '../../../shared/setTextForEntries.js';

function UpdateJournalEntryPage({ currentUser, setUserJournalEntry, firstName, message, setMessage, showModalWindow, entryData, setShowModalWindow, setJournalUpdate }) {
    const navigate = useNavigate();
    const [entryMode] = useState(entryData.depth);
    const [initialEntry, setInitialEntry] = useState(entryData.entryText || "");

    const entryLines = parseJournalLines(entryData.depth, entryData.entryText);

    //establish prop for prompts
    const [promptAnswers, setPromptAnswers] = useState(
        {
            q1: entryLines[1] || "",
            q2: entryLines[3] || "",
            q3: entryLines[5] || "",
            q4: entryLines[7] || "",
        });

    useEffect(() => {
        if (!currentUser) {
            navigate('/');
            return;
        }
    }, [currentUser, navigate]);

    const handleJournalTypeChange = (e) => {
        setInitialEntry(e.target.value);
    };

    const handlePromptChange = (key, value) => {
        setPromptAnswers(prevData => ({
            ...prevData,
            [key]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage("");
        let finalEntry = "";

        if (entryData.depth !== "2") {
            if (!initialEntry.trim()) {
                setMessage(`Your entry can't be empty—add a few thoughts before saving, ${firstName}.`);
                setShowModalWindow(true);
                return;
            }

            finalEntry = initialEntry;

        } else if (entryData.depth === "2") {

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
            const response = await updateJournalEntry(entryData.journalId, {
                entryText: finalEntry
            });

            if (response?.status === 200) {
                const updatedJournalEntriesResponse = await getAllJournalEntries();
                if (updatedJournalEntriesResponse?.status === 200) {
                    setJournalUpdate(updatedJournalEntriesResponse.data);
                }

                //clear global props
                setUserJournalEntry("");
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

    const todayMoodDisplay = setText("mood", entryData.mood);
    const todayDepthDisplay = setText("depth", entryData.depth);

    const promptsForToday = entryLines[0]
        ? [entryLines[0], entryLines[2], entryLines[4], entryLines[6]]
        : MOOD_PROMPTS[entryData.mood]?.[0] || [];

    //populate journal form with user input; provide form based on depth.
    return (
        <div className="main">
            <div className="JournalEntry">
                <h2> Welcome back, {firstName}!</h2>
                <p><strong>Your Space Today: </strong>{todayMoodDisplay}</p>
                <p><strong>Your Reflection Style: </strong>{todayDepthDisplay}</p>

                <p><strong>Entry Date:</strong> {entryData.entryDate}</p>

                {showModalWindow && (
                    <ModalWindow
                        message={message}
                        onClose={() => setShowModalWindow(false)}>
                    </ModalWindow>
                )}

                <form onSubmit={handleSubmit}>

                    {entryMode !== "2" && (
                        <div className="PromptGroup">
                            <textarea
                                className="textBox"
                                name="userJournalEntry"
                                value={initialEntry}
                                onChange={handleJournalTypeChange}
                                rows="14"
                                cols="70"
                            />
                        </div>
                    )}

                    {entryMode === "2" && promptsForToday && (
                        <div className="PromptGroup">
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

export default UpdateJournalEntryPage;
