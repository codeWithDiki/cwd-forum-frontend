import { Outlet } from "react-router";
import { NavigationMenu, NavigationMenuItem, NavigationMenuList, NavigationMenuTrigger } from "../../components/ui/navigation-menu";


export function MainLayout() {
    return (
        <div className="min-h-screen container bg-background">
            <div className="bg-white"></div>
            <NavigationMenu >
                <NavigationMenuList>
                    <NavigationMenuItem>
                        <NavigationMenuTrigger>
                            Home
                        </NavigationMenuTrigger>
                    </NavigationMenuItem>
                </NavigationMenuList>
            </NavigationMenu>

            <main className="container mx-auto px-4 py-6">
                <Outlet />
            </main>
        </div>
    )
}