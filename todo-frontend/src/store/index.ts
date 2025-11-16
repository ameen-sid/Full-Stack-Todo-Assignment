import { create } from "zustand";
import { persist } from "zustand/middleware";

interface User {
	_id: string;
	email: string;
}

interface AuthState {
	user: User | null;
	token: string | null;
	isLoggedIn: boolean;
	setUser: (user: User, token: string) => void;
	clearUser: () => void;
}

export const useAuthStore = create<AuthState>()(
	persist((set) => ({
		user: null,
		token: null,
		isLoggedIn: false,
		setUser: (user, token) => {
			set({
				user,
				token,
				isLoggedIn: true,
			});
		},
		clearUser: () => {
			set({
				user: null,
				token: null,
				isLoggedIn: false,
			});
		},
	}), { name: 'auth-storage' })
);