"use client";
import React, { useState } from "react";
import {
    motion,
    AnimatePresence,
    useScroll,
    useMotionValueEvent,
} from "framer-motion";
import { cn } from "@/lib/utils";
import { useRouter, usePathname } from "next/navigation";
import { GlassButton } from "@/components/ui/glass-button";
import { ModeToggle } from "@/components/mode-toggle";
import { useVisibility } from "@/components/visibility-context";

import { Home, Info, Sparkles } from "lucide-react";
import { LimelightNav } from "./limelight-nav";

export const FloatingNav = ({
    className,
}: {
    className?: string;
}) => {
    const { scrollYProgress } = useScroll();
    const router = useRouter();
    const { isNavbarVisible } = useVisibility();
    const pathname = usePathname();

    const navItems = [
        { id: "home", name: "Home", link: "/", icon: <Home /> },
        { id: "about", name: "About Us", link: "/about", icon: <Info /> },
        { id: "experience", name: "Our Work's", link: "/experience", icon: <Sparkles /> },
    ];

    // Find active index based on current path
    const activeIndex = navItems.findIndex(item => item.id !== "home" ? pathname.includes(item.link) : pathname === "/");

    const [visible, setVisible] = useState(true);

    useMotionValueEvent(scrollYProgress, "change", (current) => {
        if (typeof current === "number") {
            setVisible(true);
        }
    });

    if (!isNavbarVisible) return null;

    return (
        <AnimatePresence mode="wait">
            <motion.div
                initial={{
                    opacity: 0,
                    y: -20,
                }}
                animate={{
                    y: visible ? 0 : -20,
                    opacity: visible ? 1 : 0,
                }}
                transition={{
                    duration: 0.3,
                    ease: "easeOut"
                }}
                className={cn(
                    "flex max-w-fit fixed top-6 inset-x-0 mx-auto z-[5000]",
                    "items-center justify-between gap-4 px-3 py-2 rounded-2xl liquid-glass",
                    className
                )}
            >
                <LimelightNav
                    defaultActiveIndex={activeIndex !== -1 ? activeIndex : 0}
                    items={navItems.map(item => ({
                        id: item.id,
                        icon: item.icon,
                        label: item.name,
                        onClick: () => router.push(item.link)
                    }))}
                    className="bg-transparent border-none px-0 h-12"
                    iconContainerClassName="p-3"
                    limelightClassName="w-8 h-[3px]"
                />

                <div className="flex items-center pl-4 border-l border-white/10 dark:border-white/5">
                    <ModeToggle />
                </div>
            </motion.div>
        </AnimatePresence>
    );
};
