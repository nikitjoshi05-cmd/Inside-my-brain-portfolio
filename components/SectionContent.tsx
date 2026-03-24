import React from "react";
import { motion } from "framer-motion";

interface SectionContentProps {
    region: string;
}

export default function SectionContent({ region }: SectionContentProps) {
    // ----------------------------------------------------
    // About Variant
    // ----------------------------------------------------
    if (region === "about") {
        return (
            <motion.div
                className="max-w-3xl space-y-8"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
            >
                <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-4 drop-shadow-[0_0_20px_rgba(34,211,238,0.3)]">
                    ABOUT ME
                </h1>
                <h2 className="text-xl md:text-2xl text-cyan-400 font-mono uppercase tracking-widest mb-8">
                    Cognitive Architect & Engineer
                </h2>

                <p className="text-lg md:text-xl text-slate-300 leading-relaxed font-light mb-8">
                    I map the digital topography of thought. Combining robust distributed systems
                    with cinematic sensory experiences. My work revolves around making complex algorithms
                    audible, visible, and deeply interactive for the human brain.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
                    <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md">
                        <h3 className="text-cyan-300 font-mono text-sm uppercase tracking-widest mb-3">Strengths</h3>
                        <ul className="space-y-2 text-slate-300">
                            <li>↳ WebGL & GPU Compute</li>
                            <li>↳ High-Performance Next.js Architectures</li>
                            <li>↳ Mathematical Animation Engines</li>
                        </ul>
                    </div>
                    <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md">
                        <h3 className="text-cyan-300 font-mono text-sm uppercase tracking-widest mb-3">Milestones</h3>
                        <ul className="space-y-2 text-slate-300">
                            <li>↳ Shipped 10M+ MAU Frontend Systems</li>
                            <li>↳ Featured in Awwwards & FWA</li>
                            <li>↳ Top Open-Source Contributor (3D/AI)</li>
                        </ul>
                    </div>
                </div>
            </motion.div>
        );
    }

    // ----------------------------------------------------
    // Projects Variant
    // ----------------------------------------------------
    if (region === "projects") {
        return (
            <motion.div
                className="max-w-5xl space-y-8"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
            >
                <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-4 drop-shadow-[0_0_20px_rgba(168,85,247,0.3)]">
                    PROJECTS
                </h1>
                <h2 className="text-xl md:text-2xl text-purple-400 font-mono uppercase tracking-widest mb-12">
                    Digital Memory Clusters
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Project 1 */}
                    <div className="p-8 rounded-2xl bg-white/5 border border-purple-500/20 hover:border-purple-400/50 transition-colors group">
                        <h3 className="text-2xl font-bold text-white mb-2">Cognitive Engine</h3>
                        <p className="text-slate-400 mb-6 line-clamp-2">Real-time analytical brain overlay interface using raw compute shaders.</p>
                        <div className="flex flex-wrap gap-2">
                            <span className="px-3 py-1 text-xs font-mono text-purple-300 bg-purple-500/10 rounded-full border border-purple-500/20">WebGL</span>
                            <span className="px-3 py-1 text-xs font-mono text-purple-300 bg-purple-500/10 rounded-full border border-purple-500/20">Rust</span>
                        </div>
                    </div>

                    {/* Project 2 */}
                    <div className="p-8 rounded-2xl bg-white/5 border border-purple-500/20 hover:border-purple-400/50 transition-colors group">
                        <h3 className="text-2xl font-bold text-white mb-2">Project Helios</h3>
                        <p className="text-slate-400 mb-6 line-clamp-2">A high-frequency dashboard visualising globally distributed trading algorithms.</p>
                        <div className="flex flex-wrap gap-2">
                            <span className="px-3 py-1 text-xs font-mono text-purple-300 bg-purple-500/10 rounded-full border border-purple-500/20">Next.js</span>
                            <span className="px-3 py-1 text-xs font-mono text-purple-300 bg-purple-500/10 rounded-full border border-purple-500/20">TimescaleDB</span>
                        </div>
                    </div>
                </div>
            </motion.div>
        );
    }

    // ----------------------------------------------------
    // Skills Variant
    // ----------------------------------------------------
    if (region === "skills") {
        return (
            <motion.div
                className="max-w-4xl space-y-8"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
            >
                <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-4 drop-shadow-[0_0_20px_rgba(59,130,246,0.3)]">
                    SKILLS
                </h1>
                <h2 className="text-xl md:text-2xl text-blue-400 font-mono uppercase tracking-widest mb-12">
                    Engine Capabilities
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="p-6 bg-white/5 border border-blue-500/20 rounded-2xl">
                        <h3 className="text-white font-semibold mb-4 text-lg">Languages</h3>
                        <div className="flex flex-col gap-2 font-mono text-slate-400 text-sm">
                            <p>TypeScript (Advanced)</p>
                            <p>Python</p>
                            <p>Rust</p>
                            <p>GLSL / HLSL</p>
                        </div>
                    </div>

                    <div className="p-6 bg-white/5 border border-blue-500/20 rounded-2xl">
                        <h3 className="text-white font-semibold mb-4 text-lg">Frameworks</h3>
                        <div className="flex flex-col gap-2 font-mono text-slate-400 text-sm">
                            <p>React / Next.js</p>
                            <p>Three.js / R3F</p>
                            <p>TailwindCSS</p>
                            <p>Framer Motion</p>
                        </div>
                    </div>

                    <div className="p-6 bg-white/5 border border-blue-500/20 rounded-2xl">
                        <h3 className="text-white font-semibold mb-4 text-lg">Tools</h3>
                        <div className="flex flex-col gap-2 font-mono text-slate-400 text-sm">
                            <p>Docker / K8s</p>
                            <p>PostgreSQL</p>
                            <p>Figma</p>
                            <p>Git / CI-CD</p>
                        </div>
                    </div>
                </div>
            </motion.div>
        );
    }

    // ----------------------------------------------------
    // Research Variant
    // ----------------------------------------------------
    if (region === "research") {
        return (
            <motion.div
                className="max-w-3xl space-y-8"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
            >
                <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-4 drop-shadow-[0_0_20px_rgba(245,158,11,0.3)]">
                    RESEARCH
                </h1>
                <h2 className="text-xl md:text-2xl text-amber-400 font-mono uppercase tracking-widest mb-8">
                    Hypothesis & Discovery
                </h2>

                <p className="text-lg md:text-xl text-slate-300 leading-relaxed font-light mb-8">
                    The brain fundamentally misinterprets linear scrolling. By replacing traditional flat lists with
                    Z-axis depth navigation mappings, cognitive load surrounding large datasets can be demonstrably reduced.
                </p>

                <div className="p-6 mt-8 rounded-2xl bg-amber-500/5 border border-amber-500/20">
                    <h3 className="text-white font-semibold mb-2">Current Paper: Scroll-Depth Immersion</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">
                        Exploring the physiological impact of scroll-bound zoom matrices compared to native Y-axis translation.
                        Preliminary findings indicate 42% longer session retention when depth manipulation acts as the navigational anchor.
                    </p>
                </div>
            </motion.div>
        );
    }

    // ----------------------------------------------------
    // Contact Variant
    // ----------------------------------------------------
    if (region === "contact") {
        return (
            <motion.div
                className="max-w-xl space-y-8"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
            >
                <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-4 drop-shadow-[0_0_20px_rgba(16,185,129,0.3)]">
                    CONTACT
                </h1>
                <h2 className="text-xl md:text-2xl text-emerald-400 font-mono uppercase tracking-widest mb-8">
                    Establish Connection
                </h2>

                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                    <div>
                        <label className="block text-emerald-300/70 font-mono text-sm uppercase tracking-widest mb-2">Protocol Identification</label>
                        <input
                            type="text"
                            placeholder="Your Name"
                            className="w-full bg-black/40 border border-emerald-500/30 rounded-xl px-4 py-4 text-white placeholder-slate-600 focus:outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 transition-all"
                        />
                    </div>
                    <div>
                        <label className="block text-emerald-300/70 font-mono text-sm uppercase tracking-widest mb-2">Return Address</label>
                        <input
                            type="email"
                            placeholder="your@email.com"
                            className="w-full bg-black/40 border border-emerald-500/30 rounded-xl px-4 py-4 text-white placeholder-slate-600 focus:outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 transition-all"
                        />
                    </div>
                    <div>
                        <label className="block text-emerald-300/70 font-mono text-sm uppercase tracking-widest mb-2">Transmission Data</label>
                        <textarea
                            rows={4}
                            placeholder="Type your message..."
                            className="w-full bg-black/40 border border-emerald-500/30 rounded-xl px-4 py-4 text-white placeholder-slate-600 focus:outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 transition-all resize-none"
                        />
                    </div>
                    <button className="w-full py-4 bg-emerald-500/10 border border-emerald-500 hover:bg-emerald-500 hover:text-white text-emerald-400 rounded-xl font-mono uppercase tracking-widest font-semibold transition-all">
                        Initiate Transfer
                    </button>
                </form>
            </motion.div>
        );
    }

    return null;
}
