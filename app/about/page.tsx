"use client";

import { motion } from "framer-motion";
import OrbitingSkills from "@/components/ui/orbiting-skills";

export default function About() {
    return (
        <main className="min-h-screen pt-32 pb-20 px-4 md:px-8 bg-background transition-colors duration-500 overflow-hidden">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="space-y-8"
                >
                    <div>
                        <h1 className="text-5xl md:text-7xl font-bold text-foreground tracking-tighter mb-4">
                            About Us
                        </h1>
                        <div className="h-1 w-20 bg-primary rounded-full mb-8" />
                    </div>

                    <div className="space-y-6 text-lg text-muted-foreground leading-relaxed font-medium">
                        <p>
                            Decide Solutions is a modern digital agency focused on building powerful, conversion-driven websites and intelligent digital experiences for growing businesses.
                        </p>
                        <p className="text-foreground font-bold italic border-l-4 border-primary pl-4">
                            We don’t just design websites — we build digital assets that generate revenue.
                        </p>

                        <div className="space-y-4 pt-4">
                            <p className="font-semibold text-foreground">
                                Founded with the vision of helping brands stand out in a competitive market, we specialize in:
                            </p>
                            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                                {[
                                    "Custom Animated Websites",
                                    "Fully Professional Business Websites",
                                    "High-Converting Landing Pages",
                                    "App & Web Development",
                                    "Brand-Focused UI/UX Design"
                                ].map((item) => (
                                    <li key={item} className="flex items-center gap-2">
                                        <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <p className="text-primary font-bold tracking-tight text-xl pt-4">
                            Strategy + Design + Technology = Growth
                        </p>

                        <p>
                            We work closely with clients to understand their vision, market, and goals — transforming ideas into high-performance digital experiences that build trust and attract premium customers.
                        </p>

                        <p className="pt-4 text-foreground font-bold italic">
                            At Decide Solutions, we believe: Your website is not an expense. <span className="text-primary underline decoration-primary/30">It’s an investment.</span>
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                        <div className="p-6 rounded-2xl bg-card border border-border/50 shadow-sm">
                            <h4 className="text-3xl font-bold text-foreground mb-1">3+</h4>
                            <p className="text-sm text-muted-foreground uppercase tracking-wider font-semibold">Projects</p>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="relative flex justify-center items-center"
                >
                    {/* Tech Ball Section */}
                    <div className="relative w-full aspect-square max-w-[500px]">
                        <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent rounded-full blur-3xl" />
                        <div className="relative z-10">
                            <h3 className="absolute -top-8 left-1/2 -translate-x-1/2 text-xs uppercase tracking-[0.3em] font-bold text-primary opacity-50">
                                Tech Core
                            </h3>
                            <OrbitingSkills />
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Leadership Section */}
            <div className="max-w-7xl mx-auto mt-32">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-foreground tracking-tighter mb-4">
                        The Leadership
                    </h2>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto font-medium">
                        Meet the visionaries behind Decide Solutions.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {/* Founder Card */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="group relative rounded-[2.5rem] overflow-hidden liquid-glass border border-black/5 dark:border-white/10 p-8 flex flex-col items-center text-center hover:border-primary/30 transition-all duration-500 shadow-sm hover:shadow-2xl dark:shadow-none bg-white/5 dark:bg-black/5"
                    >
                        <div className="relative w-48 h-48 mb-8 rounded-full overflow-hidden border-4 border-primary/20 p-1 group-hover:border-primary/40 transition-colors duration-500">
                            <img
                                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800&auto=format&fit=crop"
                                alt="Founder"
                                className="w-full h-full object-cover rounded-full grayscale group-hover:grayscale-0 transition-all duration-700 scale-110 group-hover:scale-100"
                            />
                        </div>
                        <h3 className="text-3xl font-bold text-foreground mb-2">Hemanth Reddy</h3>
                        <p className="text-primary font-bold uppercase tracking-[0.2em] text-xs mb-6 px-4 py-1.5 rounded-full bg-primary/5 border border-primary/10">
                            Director & Founder
                        </p>
                        <p className="text-muted-foreground leading-relaxed italic text-lg line-clamp-3">
                            "Leads client operations, business strategy, and overall company management. Focused on smooth execution and strong client relationships."
                        </p>
                    </motion.div>

                    {/* Co-founder Card */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="group relative rounded-[2.5rem] overflow-hidden liquid-glass border border-black/5 dark:border-white/10 p-8 flex flex-col items-center text-center hover:border-primary/30 transition-all duration-500 shadow-sm hover:shadow-2xl dark:shadow-none bg-white/5 dark:bg-black/5"
                    >
                        <div className="relative w-48 h-48 mb-8 rounded-full overflow-hidden border-4 border-primary/20 p-1 group-hover:border-primary/40 transition-colors duration-500">
                            <img
                                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=800&auto=format&fit=crop"
                                alt="Dhanush Yadav"
                                className="w-full h-full object-cover rounded-full grayscale group-hover:grayscale-0 transition-all duration-700 scale-110 group-hover:scale-100"
                            />
                        </div>
                        <h3 className="text-3xl font-bold text-foreground mb-2">Dhanush Yadav</h3>
                        <p className="text-primary font-bold uppercase tracking-[0.2em] text-xs mb-6 px-4 py-1.5 rounded-full bg-primary/5 border border-primary/10">
                            Co-Founder & Full-Stack Developer
                        </p>
                        <p className="text-muted-foreground leading-relaxed italic text-lg line-clamp-3">
                            "Tech architect behind Decide Solutions, specializing in full-stack development and high-end 3D visuals that bring digital experiences to life."
                        </p>
                    </motion.div>
                </div>
            </div>
        </main>
    );
}
