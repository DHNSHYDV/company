"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ShaderAnimation } from "@/components/ui/shader-animation";
import { BackgroundPaths } from "@/components/ui/background-paths";
import { GlassButton } from "@/components/ui/glass-button";
import { useVisibility } from "@/components/visibility-context";

export default function Home() {
    const { isLocked, setIsLocked, setIsNavbarVisible } = useVisibility();

    const handleUnlock = () => {
        setIsLocked(false);
        setIsNavbarVisible(true);
    };

    return (
        <main className="relative min-h-screen w-full overflow-hidden">
            <AnimatePresence mode="wait">
                {isLocked ? (
                    <motion.div
                        key="lock-screen"
                        initial={{ opacity: 1 }}
                        exit={{ opacity: 0, scale: 1.1, filter: "blur(20px)" }}
                        transition={{ duration: 1.2, ease: "easeInOut" }}
                        className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black"
                    >
                        <div className="absolute inset-0 z-0">
                            <ShaderAnimation />
                        </div>

                        <div className="relative z-10 flex flex-col items-center justify-center text-center px-4">
                            <motion.h1
                                initial={{ y: 20, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.5, duration: 0.8 }}
                                className="text-white text-6xl md:text-8xl font-bold tracking-tighter mb-4 drop-shadow-2xl"
                            >
                                Decide Solutions
                            </motion.h1>
                            <motion.p
                                initial={{ y: 20, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.7, duration: 0.8 }}
                                className="text-white/80 text-xl md:text-2xl font-medium tracking-tight mb-12 drop-shadow-lg"
                            >
                                Decide Your Design
                            </motion.p>

                            <motion.div
                                initial={{ scale: 0.9, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{ delay: 1, duration: 0.5 }}
                            >
                                <GlassButton
                                    size="lg"
                                    onClick={handleUnlock}
                                    className="scale-110 active:scale-95 transition-transform"
                                >
                                    Unlock Experience
                                </GlassButton>
                            </motion.div>
                        </div>
                    </motion.div>
                ) : (
                    <motion.div
                        key="home-screen"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        className="fixed inset-0 z-0 h-screen w-full"
                    >
                        {/* Background Content */}
                        <BackgroundPaths title="Decide Solutions" />
                    </motion.div>
                )}
            </AnimatePresence>
        </main>
    );
}
