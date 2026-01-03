import Sidebar from "./_components/sidebar";

export default function HrLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
    <div className="w-full h-screen flex">
        <aside className="w-1/5 h-full bg-orange-300 rounded-r-3xl">
            <Sidebar />
        </aside>
        <main className="w-4/5 h-full bg-green-300 overflow-auto p-6">
            {children}
        </main>
    </div>
);
}