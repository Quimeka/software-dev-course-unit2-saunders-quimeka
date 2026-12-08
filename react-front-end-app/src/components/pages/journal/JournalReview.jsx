import { useState, useEffect } from 'react';
import setText, { parseJournalLines } from '../../../shared/setTextForEntries.js';
import { useNavigate } from 'react-router';
import { deleteJournalEntry, getAllJournalEntries } from '../../../services/journalService.js';
import ModalWindow from '../common/ModalWindow.jsx'
import '../../../styles/journal-custom.css';

export default function JournalReview({ isSubscribed, currentUser, date, firstName, journalUpdate, setJournalUpdate, setEntryData, setShowModalWindow, setMessage, message }) {
    const navigate = useNavigate();

    useEffect(() => {
        if (!currentUser) {
            navigate('/');
            return;
        }
    }, [currentUser, navigate]);

    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const year = date.getFullYear();
    const formattedDateDisplay = `${month}-${day}-${year}`;
    const dateForBackend = `${year}-${month}-${day}`;

    //pull logged journals and filter based on backend entryDate
    const entryList = (journalUpdate || []).filter(entry => entry.entryDate === dateForBackend);
    const todaysDate = new Date().toLocaleDateString('en-CA');

    //make current date entries editable for user 
    const showEditButton = dateForBackend === todaysDate;
    const [deletingEntry, setDeletingEntry] = useState(false);
    const [showDeleteError, setShowDeleteError] = useState(false);

    //delete entries via backend API; refresh journal list
    const handleDelete = async (journalItem) => {
        try {
            setDeletingEntry(true);
            const response = await deleteJournalEntry(journalItem.journalId);
            if (response?.status === 204) {
                const updatedJournalEntriesResponse = await getAllJournalEntries();
                if (updatedJournalEntriesResponse?.status === 200) {
                    setJournalUpdate(updatedJournalEntriesResponse.data);
                }
            }
        } catch {
            setMessage(`We couldn't remove that entry just now. Please give it another try in a moment.`);
            setShowDeleteError(true);
        } finally {
            setDeletingEntry(false);
        }
    };

    //edit entry based on user feedback
    const handleEdit = (journalItem) => {
        setEntryData(journalItem);
        setShowModalWindow(false);
        navigate('/edit-entry');
    }
    //display journal entries for the selected date format by depth and mood; provide edit and delete options for current date entries.
    return (
        <div className="mainJournal">
            <h2>Details for {formattedDateDisplay}</h2>

            {showDeleteError && (
                <ModalWindow
                    message={message}
                    onClose={() => setShowDeleteError(false)}>
                </ModalWindow>
            )}

            <div className="modalJournalSection">
                {entryList.length === 0 ? (
                    <p>No records or journal entries for this day, {firstName}!</p>
                ) : (
                    entryList.map((item, index) => {
                        const lines = parseJournalLines(item.depth, item.entryText);

                        return (
                            <div key={item.journalId || index} className="journalEntryCard">
                                <h3>Session #{index + 1}</h3>
                                <p className="modalEntryData"><strong>Mood:</strong> {setText("mood", item.mood)}</p>
                                <p className="modalEntryData"><strong>Preference:</strong> {setText("depth", item.depth)}</p>
                                <div className="modalEntryDataTextResponses" style={{ whiteSpace: 'pre-line' }}>
                                    <p className="JournalHeader"><strong>Journal Entry:</strong></p>
                                    {lines.map((line, lineIndex) => (
                                        <p key={lineIndex}>
                                            {(lineIndex % 2 === 0 && item.depth === "2") ? (
                                                <strong>{line}</strong>
                                            ) : (<>{line}</>
                                            )}
                                        </p>
                                    ))}
                                </div>
                                {showEditButton && !isSubscribed &&
                                    <button className="editButton" type="button" disabled={deletingEntry} onClick={() => handleEdit(item)}>Edit</button>}
                                {isSubscribed &&
                                    <button className="editButton" type="button" disabled={deletingEntry} onClick={() => handleEdit(item)}>Edit</button>}
                                <button className="deleteButton" type="button" disabled={deletingEntry} onClick={() => handleDelete(item)}>Delete Session #{index + 1}</button>
                            </div>
                        );
                    })
                )}
            </div>
        </div>
    );
}
