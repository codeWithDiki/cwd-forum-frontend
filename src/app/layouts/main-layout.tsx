import { Outlet } from "react-router";

import Logo from "@/assets/logo.png";
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuList, NavigationMenuTrigger } from "@/components/ui/navigation-menu";

import CategoryList  from "@/features/category/components/category-list";

export function MainLayout() {
    return (
        <div className="min-h-screen">

            <div className="sticky w-full top-0 bg-white shadow-md py-2 z-10">
                <div className="container flex items-center mx-auto px-4">
                    <div className="flex items-center gap-2 shrink-0">
                        <figure className="h-12 w-auto relative">
                            <img src={Logo} alt="Logo" className="w-full h-full rounded-md" />
                        </figure>
                        <h3 className="font-bold text-base">
                            Forum ID
                        </h3>
                    </div>
                    <div className="w-full flex-1 flex items-center justify-center">
                        <NavigationMenu>
                            <NavigationMenuList>
                                <NavigationMenuItem>
                                    <NavigationMenuTrigger>
                                        Categories
                                    </NavigationMenuTrigger>
                                    <NavigationMenuContent>
                                        <ul className="w-96">
                                            <li title="Introduction">
                                                Re-usable components built with Tailwind CSS.
                                            </li>
                                            <li title="Installation">
                                                How to install dependencies and structure your app.
                                            </li>
                                            <li title="Typography">
                                                Styles for headings, paragraphs, lists...etc
                                            </li>
                                        </ul>
                                    </NavigationMenuContent>
                                </NavigationMenuItem>
                            </NavigationMenuList>
                        </NavigationMenu>
                    </div>
                </div>
            </div>

            <main className="container mx-auto px-4 py-6">
                <div className="grid grid-cols-12 gap-3">
                    <div className="col-span-2 border-r border-primary-200 min-h-screen px-2">
                        <CategoryList />
                    </div>
                    <div className="col-span-8">
                        <Outlet />
                    </div>
                    <div className="col-span-2">

                    </div>
                </div>
            </main>
        </div>
    )
}