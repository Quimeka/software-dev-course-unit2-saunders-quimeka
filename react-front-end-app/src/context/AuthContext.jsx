import { createContext, useEffect, useState } from 'react';
import {
	getEmailFromStorage,
	getTokenFromStorage,
	removeTokenFromStorage,
} from '@services/storageService';
import { validateToken } from '@services/authService';

//Get token from storage and set initial auth state. If no token is found, set auth state to null.
const initialAuth = {
	token: getTokenFromStorage() || null,
	email: getEmailFromStorage() || null,
	isAuthenticated: false,
};

export const AuthContext = createContext();

export const AuthContextProvider = ({ children }) => {
	const [auth, setAuth] = useState(initialAuth);
	//async function to check if the token is valid and set the auth state accordingly. If the token is invalid, remove it from storage and set auth state to null.
	const checkAuthStatus = async () => {
		if (auth.token && auth.email) {
			try {
				await validateToken({ token: auth.token, email: auth.email });
				setAuth({
					token: auth.token,
					email: auth.email,
					isAuthenticated: true,
				});
			} catch (error) {
				console.error(error.message);
				removeTokenFromStorage();
				setAuth(initialAuth);
			}
		}
	};
	//Should run immediatey after the component mounts to check if the token is valid and set the auth state accordingly. 
	useEffect(() => {
		checkAuthStatus();
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	return (
		<AuthContext.Provider value={{ auth, setAuth }}>
			{children}
		</AuthContext.Provider>
	);
};
