"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { usePathname } from "next/navigation";

type VisibilityContextType = {
    isNavbarVisible: boolean;
    setIsNavbarVisible: (visible: boolean) => void;
    isLocked: boolean;
    setIsLocked: (locked: boolean) => void;
};

const VisibilityContext = createContext<VisibilityContextType | undefined>(undefined);

export function VisibilityProvider({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const [isNavbarVisible, setIsNavbarVisible] = useState(pathname !== "/");
    const [isLocked, setIsLocked] = useState(true);

    // Initial check: if we start on a subpage, it's not locked and navbar is visible
    useEffect(() => {
        if (pathname !== "/") {
            setIsLocked(false);
            setIsNavbarVisible(true);
        }
    }, [pathname]);

    return (
        <VisibilityContext.Provider
            value={{ isNavbarVisible, setIsNavbarVisible, isLocked, setIsLocked }}
        >
            {children}
        </VisibilityContext.Provider>
    );
}

export function useVisibility() {
    const context = useContext(VisibilityContext);
    if (context === undefined) {
        throw new Error("useVisibility must be used within a VisibilityProvider");
    }
    return context;
}
