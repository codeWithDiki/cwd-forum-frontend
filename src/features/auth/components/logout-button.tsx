import { useNavigate } from "react-router";

import { useLogout } from "../hooks/use-logout";

import { useAuthStore } from "../stores/auth-store";

export function LogoutButton() {
    const navigate = useNavigate();
    const logout = useAuthStore((state) => state.logout);

    const loginMutation = useLogout();

    const handleLogout = () => {
        loginMutation.mutate(undefined, {
            onSuccess: () => {
                logout();
                navigate("/auth/login");
            },
            onError: (error) => {
                console.error("Logout failed:", error);
            }
        });
    }
    

    

    return (
        <button onClick={handleLogout} className="px-4 py-2 bg-red-500 text-white rounded">
            Logout
        </button>
    );
}