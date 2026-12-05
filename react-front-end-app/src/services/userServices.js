import apiClient from '@config/api-client';

export const getUserByEmail = (email) => {
    return apiClient.get(`/users/email/${email}`);
};

export const getSubscription = () => {
    return apiClient.get('/subscription');
};
