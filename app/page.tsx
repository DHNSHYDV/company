"use client";
import { BackgroundPaths } from "@/components/ui/background-paths";
import { ModeToggle } from "@/components/mode-toggle";
import { FloatingNav } from "@/components/ui/floating-navbar";
import { Home as HomeIcon, MessageSquare, User } from "lucide-react";

export default function Home() {
    const navItems = [
        {
            name: "Home",
            link: "/",
            icon: <HomeIcon className="h-4 w-4 text-neutral-500 dark:text-white" />,
        },
        {
            name: "About",
            link: "/about",
            icon: <User className="h-4 w-4 text-neutral-500 dark:text-white" />,
        },
        {
            name: "Contact",
            link: "/contact",
            icon: <MessageSquare className="h-4 w-4 text-neutral-500 dark:text-white" />,
        },
    ];

    return (
        <main className="relative min-h-screen">
            <div className="absolute top-4 right-4 z-50">
                <ModeToggle />
            </div>

            {/* Temporarily commented out for isolation */}
            <FloatingNav navItems={navItems} />

            <BackgroundPaths title="Decide Solutions" />

            {/* Dummy content to enable scrolling for testing navbar behavior */}
            <div className="h-[100vh] w-full bg-neutral-100 dark:bg-neutral-900 flex items-center justify-center">
                <div className="max-w-2xl px-4 text-center">
                    <h2 className="text-2xl font-bold mb-4 text-neutral-800 dark:text-white">Scroll Down</h2>
                    <p className="text-neutral-600 dark:text-neutral-400">
                        This section allows you to scroll down and observe the floating navbar behavior.
                        Scroll down to hide the navbar, and scroll up to reveal it again.
                    </p>
                </div>
            </div>
        </main>
    );
}
