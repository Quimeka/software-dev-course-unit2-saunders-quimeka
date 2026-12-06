import apiClient from '@config/api-client';

export const addNewContactMessage = (contactMessageData) => {
    return apiClient.post('/contactMessage/add', contactMessageData);
};
