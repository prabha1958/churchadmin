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

        </header>
    );
}