import apiClient from '@config/api-client';

export const addNewJournalEntry = (entryData) => {
    return apiClient.post('/journalEntry/add', entryData);
};

export const getAllJournalEntries = () => {
    return apiClient.get('/journalEntry');
};

export const getJournalEntryById = (journalId) => {
    return apiClient.get(`/journalEntry/details/${journalId}`);
};

export const getJournalEntriesByDate = (entryDate) => {
    return apiClient.get(`/journalEntry/date/${entryDate}`);
};

export const updateJournalEntry = (journalId, entryData) => {
    return apiClient.put(`/journalEntry/update/${journalId}`, entryData);
};

export const deleteJournalEntry = (journalId) => {
    return apiClient.delete(`/journalEntry/delete/${journalId}`);
};
