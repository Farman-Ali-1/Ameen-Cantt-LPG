'use client'
import Sidebar from "./_components/sidebar"
import { use, useEffect } from "react"
export default function AdminLayout({
    children,
}: {
    children: React.ReactNode
}) {
    useEffect(() => {
        const role = localStorage.getItem('role')
        if ( role !== 'admin' ) {
            window.location.href = '/'
        }
    }, [])
    return (
        <div className="w-full h-screen flex">
            {/* Sidebar */}
            <aside className="w-1/5 h-full bg-orange-300 rounded-r-3xl">
                <Sidebar />
            </aside>

            {/* Content Area */}
            <main className="w-4/5 h-full bg-green-300 overflow-auto p-6">
                {children}
            </main>
        </div>
    )
}
