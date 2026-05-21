import { Outlet } from "react-router";


export function AuthLayout() {
    return (
        <div className="min-h-screen px-4 contain flex items-center justify-center">
            <Outlet />
        </div>
    );
}