"use client";

import { motion } from "framer-motion";
import { GlassButton } from "@/components/ui/glass-button";

const projects = [
    {
        title: "Aurum Timepieces",
        description: "A premium luxury watch brand dashboard featuring glassmorphic UI elements and high-end product showcase.",
        image: "file:///Users/apple/.gemini/antigravity/brain/494e1ae7-8a9a-46d2-8aa3-fd5c3ccdc23e/project_1_ux_design_1772116211279.png",
        tags: ["UX Design", "Glassmorphism", "Luxury"]
    },
    {
        title: "Futuristic 3D Restoration",
        description: "Interactive 3D model restoration platform demonstrating the power of modern web technologies in heritage preservation.",
        image: "file:///Users/apple/.gemini/antigravity/brain/494e1ae7-8a9a-46d2-8aa3-fd5c3ccdc23e/project_2_3d_restoration_sneaker_1772116240427.png",
        tags: ["3D Modeling", "Next.js", "Innovation"]
    },
    {
        title: "Iridescent Shaders",
        description: "Experimental abstract shader art exploring fluid dynamics and organic liquid metal textures in the browser.",
        image: "file:///Users/apple/.gemini/antigravity/brain/494e1ae7-8a9a-46d2-8aa3-fd5c3ccdc23e/project_3_abstract_shader_art_premium_1772116262976.png",
        tags: ["WebGL", "Shaders", "Digital Art"]
    }
];

export default function Experience() {
    return (
        <main className="min-h-screen pt-32 pb-20 px-4 md:px-8 bg-background transition-colors duration-500">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <h1 className="text-5xl md:text-7xl font-bold text-foreground tracking-tighter mb-4">
                        Our Work&apos;s
                    </h1>
                    <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto font-medium">
                        Exploring the intersection of design, technology, and interactive artistry.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, idx) => (
                        <motion.div
                            key={project.title}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: idx * 0.2 }}
                            className="group relative rounded-3xl overflow-hidden liquid-glass border border-black/5 dark:border-white/10 hover:border-black/10 dark:hover:border-white/20 transition-all duration-500 shadow-sm hover:shadow-xl dark:shadow-none"
                        >
                            <div className="aspect-[4/5] overflow-hidden">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                {/* Dynamic overlay for light/dark mode readability */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-60 dark:opacity-80" />
                            </div>

                            <div className="absolute inset-0 flex flex-col justify-end p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                <div className="flex gap-2 mb-4">
                                    {project.tags.map(tag => (
                                        <span key={tag} className="text-[10px] uppercase tracking-widest px-2 py-1 rounded-full bg-white/20 dark:bg-white/10 text-white border border-white/20 dark:border-white/10 backdrop-blur-md font-semibold">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-2 underline-offset-4 group-hover:underline decoration-white/30">{project.title}</h3>
                                <p className="text-white/90 dark:text-white/70 text-sm leading-relaxed mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 font-medium">
                                    {project.description}
                                </p>
                                <GlassButton
                                    size="sm"
                                    className="w-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 border-white/20 text-white"
                                >
                                    View Project
                                </GlassButton>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </main>
    );
}
