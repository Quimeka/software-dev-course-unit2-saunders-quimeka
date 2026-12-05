import apiClient from '@config/api-client';

//Please go use Axious to make requests to the backend API. Use the apiClient instance to make requests. The apiClient instance is configured to include the token in the Authorization header for all requests except login and register.
export const requestRegistration = userProfile => {
	return apiClient.post('/users/register', userProfile);
};

export const requestLogin = authRequest => {
	return apiClient.post('/users/login', authRequest);
};

export const requestLogout = () => {
	return apiClient.post('/users/logout');
};

export const validateToken = validationRequest => {
	return apiClient.post('/users/validate-token', validationRequest);
};
