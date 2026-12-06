import apiClient from '@config/api-client';

export const getUserById = (id) => {
    return apiClient.get(`/users/details/${id}`);
};

export const getUserByEmail = (email) => {
    return apiClient.get(`/users/email/${email}`);
};

export const updateUser = (id, userData) => {
    return apiClient.put(`/users/update/${id}`, userData);
};

export const updatePassword = (id, passwordData) => {
    return apiClient.put(`/users/password/${id}`, passwordData);
};

export const deleteUser = (id) => {
    return apiClient.delete(`/users/delete/${id}`);
};

export const updateUserAppearance = (id, appearanceData) => {
  return apiClient.put(`/users/appearance/${id}`, appearanceData); // match your existing axios helper/baseURL
};
