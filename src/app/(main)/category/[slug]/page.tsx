import { notFound } from "next/navigation";
import CategoryJobList from "./CategoryJobList";

const CATEGORIES: Record<string, { label: string; icon: string; count: number }> = {
    "giao-hang": { label: "Giao hàng", icon: "local_shipping", count: 124 },
    "phuc-vu": { label: "Phục vụ", icon: "restaurant", count: 86 },
    "gia-su": { label: "Gia sư", icon: "menu_book", count: 42 },
    "su-kien": { label: "Sự kiện", icon: "groups", count: 215 },
    "thiet-ke": { label: "Thiết kế", icon: "brush", count: 96 },
    "media": { label: "Media", icon: "camera_enhance", count: 54 },
};

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const category = CATEGORIES[slug];

    if (!category) {
        return notFound();
    }

    return <CategoryJobList category={category} slug={slug} />;
}
