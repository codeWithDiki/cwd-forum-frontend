import { LogoutButton } from "@/features/auth/components/logout-button";
import { useCategories } from "../hook/use-categories";
import { Link, useLocation } from "react-router";

interface CategoryData {
    id: number;
    parent_id: number | null;
    name: string;
    slug: string;
    description: string;
    sort_order: number;
    is_private: boolean;
    icon_url: string;
}

function CategoryList() {
    const categoriesQuery = useCategories();

    const location = useLocation();

    console.log("Current location:", location.pathname);

    if (categoriesQuery.isLoading) {
        console.log("Loading categories...");
    }

    if (categoriesQuery.isError) {
        console.error("Error loading categories:", categoriesQuery.error);
    }

    const categories = categoriesQuery.data?.pages.flatMap((page: { data: CategoryData[] }) => page.data) || [];

    console.log("Categories query data:", categories);

    console.log("Categories data:", categories);

    return (
        <div className="space-y-3 sticky top-22">
            <ul className="space-y-1">
                <li className={"flex gap-1 items-center px-4 py-2 relative rounded-md" + (location.pathname == "/" ? " bg-primary/10" : "")}>
                    <h4 className={location.pathname == "/" ? 'text-primary-600':'text-[#5D4038]'}>
                        Home
                    </h4>
                    <Link to="/" className="absolute inset-0" />
                </li>
                {categories?.map((category: any) => (
                    <li key={category.id} className={"flex relative gap-4 items-center px-4 py-2 rounded-md" + (location.pathname == `/categories/${category.slug}` ? " bg-primary/10 text-primary-600" : " text-[#5D4038]")}>
                        <figure>
                            <img src={category.icon_url} alt="Icon" className="w-8 rounded-md" />
                        </figure>
                        <h4 className="truncate text-sm">
                            {category.name}
                        </h4>
                        <Link to={`/categories/${category.slug}`} className="absolute inset-0" />
                    </li>
                ))}
                <LogoutButton />
            </ul>
        </div>
    );
}

export default CategoryList;