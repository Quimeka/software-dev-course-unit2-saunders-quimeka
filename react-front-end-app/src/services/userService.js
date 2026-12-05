import apiClient from '@config/api-client';

export const getUserByEmail = (email) => {
    return apiClient.get(`/users/email/${email}`);
};
