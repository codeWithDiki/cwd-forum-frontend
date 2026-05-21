import { create } from "zustand";

type User = {
    id: number;
    name: string;
    username: string;
    email: string;
    avatar: string;
};

type AuthState = {
    token: string | null;
    user: User | null;

    setAuth: (
        token: string,
        user: User
    ) => void;

    logout: () => void;
};

export const useAuthStore =
    create<AuthState>((set) => ({
        token:
            localStorage.getItem(
                "access_token"
            ),

        user: localStorage.getItem(
            "user"
        )
            ? JSON.parse(
                localStorage.getItem(
                    "user"
                ) as string
            )
            : null,

        setAuth: (token, user) => {
            localStorage.setItem(
                "access_token",
                token
            );

            localStorage.setItem(
                "user",
                JSON.stringify(user)
            );

            set({
                token,
                user,
            });
        },

        logout: () => {
            localStorage.removeItem(
                "access_token"
            );

            localStorage.removeItem(
                "user"
            );

            set({
                token: null,
                user: null,
            });
        },
    }));