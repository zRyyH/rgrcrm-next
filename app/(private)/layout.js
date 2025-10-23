import Sidebar from "@/components/layout/SideBar";

export default function PrivateLayout({ children }) {
    return (
        <div className="flex h-screen flex-col">
            <Sidebar />
            <div className="flex items-start justify-center min-h-screen">
                <main className="w-full animate-fadeSlideIn pl-28 min-h-screen">
                    {children}
                </main>
            </div>
        </div>
    );
}