"use client";

import { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { Home, Settings, MessageCircle, Brain, Filter } from "lucide-react";
import { FloatingSidebar } from "@/components/layout/SideBar/ui";

const menuItems = [
    { id: "home", icon: Home, label: "Início", href: "/home" },
    { id: "commercial", icon: MessageCircle, label: "Comercial", href: "/commercial" },
    { id: "agent", icon: Brain, label: "Agente de IA", href: "/ia" },
    { id: "funnel", icon: Filter, label: "Funil", href: "/funnel" },
    { id: "settings", icon: Settings, label: "Configurações", href: "/settings" },
];

export default function SideBar() {
    const router = useRouter();
    const pathname = usePathname();
    const [activeItem, setActiveItem] = useState(null);

    useEffect(() => {
        const currentItem = menuItems.find(item => item.href === pathname);
        if (currentItem) {
            setActiveItem(currentItem.id);
        }
    }, [pathname]);

    const handleItemClick = (id) => {
        const item = menuItems.find(item => item.id === id);
        if (item) {
            setActiveItem(id);
            router.push(item.href);
        }
    };

    const handleLogout = () => {
        router.push("/");
    };

    return (
        <FloatingSidebar
            avatarSrc="/avatar.jpg"
            avatarFallback="R"
            onLogout={handleLogout}
        >
            {menuItems.map((item) => (
                <FloatingSidebar.Item
                    key={item.id}
                    id={item.id}
                    icon={item.icon}
                    label={item.label}
                    isActive={activeItem === item.id}
                    onClick={handleItemClick}
                />
            ))}
        </FloatingSidebar>
    );
}