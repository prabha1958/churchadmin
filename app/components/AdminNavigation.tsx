
"use client";

import Link from "next/link";
import { useState } from "react";
import { useAuth } from "../context/auth-provider";

const menuGroups = [
    {
        title: "Dashboard",
        items: [
            { label: "Home", href: "/admin/dashboard" },
        ],
    },
    {
        title: "Church Management",
        items: [
            { label: "Members", href: "/admin/members" },
            { label: "Messages", href: "/admin/messages" },
            { label: "Subscriptions", href: "/admin/subscriptions" },
            { label: "Alliances", href: "/admin/alliances" },
            { label: "Events", href: "/admin/events" },
            { label: "Poor Feeding", href: "/admin/poor-feeding" },
            { label: "Reports", href: "/admin/reports" },
        ],
    },
];

export default function AdminNavigation() {
    const [open, setOpen] = useState(false);
    const { logout } = useAuth();

    return (
        <header className="sticky top-0 z-40 border-b border-slate-200 bg-white">
            <div className="mx-auto flex min-h-16 max-w-[950px] items-center justify-between gap-3 px-4">
                <Link
                    href="/admin/dashboard"
                    className="flex items-center gap-2 font-bold text-[#191970]"
                >
                    <span className="text-2xl" aria-hidden="true">✝</span>
                    <span>Church Admin</span>
                </Link>



                <div className="relative">
                    <button
                        type="button"
                        onClick={() => setOpen((value) => !value)}
                        aria-expanded={open}
                        aria-haspopup="true"
                        className="flex items-center gap-2 rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                    >
                        Menu
                        <span aria-hidden="true">{open ? "▲" : "▼"}</span>
                    </button>

                    {open && (
                        <>
                            <button
                                type="button"
                                aria-label="Close menu"
                                className="fixed inset-0 z-40 cursor-default"
                                onClick={() => setOpen(false)}
                            />


                            <div className="absolute right-0 z-50 mt-2 w-64 rounded-xl border border-slate-200 bg-white p-2 shadow-xl">
                                {menuGroups.map((group) => (
                                    <div key={group.title} className="mb-2">
                                        <p className="px-3 py-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
                                            {group.title}
                                        </p>

                                        {group.items.map((item) => (
                                            <Link
                                                key={item.href}
                                                href={item.href}
                                                onClick={() => setOpen(false)}
                                                className="block rounded-lg px-3 py-2.5 text-sm text-slate-700 hover:bg-indigo-50 hover:text-[#191970]"
                                            >
                                                {item.label}
                                            </Link>
                                        ))}
                                    </div>
                                ))}

                                <div className="border-t border-slate-100 pt-2">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setOpen(false);
                                            void logout();
                                        }}
                                        className="w-full rounded-lg px-3 py-2.5 text-left text-sm font-medium text-red-600 hover:bg-red-50"
                                    >
                                        Sign out
                                    </button>
                                </div>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </header>
    );
}
