import apiClient from '@config/api-client';

export const getSubscription = () => {
    return apiClient.get('/subscription');
};

export const updateSubscription = () => {
    return apiClient.put('/subscription/update');
};

export const cancelSubscription = () => {
    return apiClient.put('/subscription/cancel');
};
