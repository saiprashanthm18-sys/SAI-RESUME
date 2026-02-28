import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    ArrowRight,
    Briefcase,
    Code,
    Mail,
    Phone,
    ExternalLink,
    ChevronDown,
    GraduationCap,
    Trophy,
    BookOpen,
    Linkedin
} from 'lucide-react';

const skills = [
    { name: 'React (Frontend Development)', level: 95 },
    { name: 'UI/UX Design Principles', level: 90 },
    { name: 'JavaScript & AI Tools', level: 92 },
    { name: 'Responsive Web Design', level: 95 },
    { name: 'Database Handling', level: 85 },
    { name: 'System Design', level: 80 },
];

const projects = [
    {
        title: 'RenewTrack AI',
        date: '01/2026 - 02/2026',
        desc: 'Intelligent sustainability monitoring system for tracking and optimizing renewable energy.',
        details: 'Collects real-time data from energy sources and transportation. Uses AI to predict demand and suggest eco-friendly alternatives. Focused on reducing carbon emissions and operational costs.',
        tech: ['AI', 'Data Analytics', 'Sustainability']
    },
    {
        title: 'EduPredict AI',
        date: '08/2025 - 10/2025',
        desc: 'AI-Based Dropout Prediction & Counseling System.',
        details: 'Identifies at-risk students using machine learning on academic and socio-economic indicators. Provides personalized counseling interventions to bridge the gap between data and care.',
        tech: ['Machine Learning', 'Education', 'Analytics']
    },
    {
        title: 'Analytiq Core',
        date: 'Current',
        desc: 'Internal SaaS product managing startup operations & client success.',
        details: 'A comprehensive ERP/CRM solution serving as the backbone for Analytiq Solutions. Incorporates project management, financial tracking, and client portals.',
        tech: ['Next.js', 'Node', 'MongoDB']
    },
];

const education = [
    {
        degree: "Bachelor of Engineering in CSE",
        institution: "St. Joseph College of Engineering",
        duration: "08/2024 - 08/2028",
        info: "CGPA: 8.41/10. Demonstrating strength in analytical thinking and system principles."
    }
];

const achievements = [
    "3rd Prize in Project Expo - Feb 2026",
    "Innovation Catalyst Shield - Feb 2026",
    "Distinguished Finalist Recognition - Feb 2026"
];

export default function ExecutiveMode() {
    const [expandedProject, setExpandedProject] = useState(null);

    return (
        <div className="font-sans text-slate-100 bg-slate-950 min-h-screen relative overflow-hidden">
            {/* Background Gradients */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
                <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-blue-600/10 rounded-full blur-[120px]"></div>
                <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-blue-900/30 rounded-full blur-[120px]"></div>
            </div>

            <div className="relative z-10 max-w-6xl mx-auto px-6 py-24 sm:py-32">
                {/* Hero Section */}
                <motion.section
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="mb-32"
                >
                    <div className="inline-block px-4 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-sm font-medium mb-6 backdrop-blur-sm">
                        2+ Years Experience | CGPA 8.41
                    </div>
                    <h1 className="text-5xl sm:text-7xl font-bold mb-6 tracking-tight">
                        Sai Prashanth M.<br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500 text-4xl sm:text-6xl">
                            Web and App Developer
                        </span>
                    </h1>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        className="text-lg sm:text-xl text-slate-300 max-w-3xl mb-10 leading-relaxed font-normal border-l-4 border-blue-600 pl-6 py-2 bg-slate-900/30 rounded-r-xl"
                    >
                        I combine strong engineering fundamentals with advanced AI-assisted development to build efficient, scalable digital systems. As the Founder of Analytiq Solutions, I specialize in <span className="text-blue-400">UI/UX architecture and system design</span>, leveraging emerging AI tools to optimize innovation.
                    </motion.p>

                    <div className="flex flex-wrap gap-4">
                        <a href="#contact" className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-medium transition-all shadow-lg shadow-blue-500/20 flex items-center gap-2">
                            Get in touch <ArrowRight size={18} />
                        </a>
                        <a href="https://linkedin.com/in/sai-prashanth-m-m-sjce" target="_blank" className="px-6 py-3 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg font-medium border border-slate-700 transition-all flex items-center gap-2">
                            <Linkedin size={18} /> LinkedIn
                        </a>
                    </div>
                </motion.section>

                {/* Main Content Grid */}
                <div className="grid md:grid-cols-3 gap-12 mb-32">
                    {/* Left: About & Education */}
                    <div className="md:col-span-2 space-y-12">
                        <motion.section
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
                                <Briefcase className="text-blue-400" /> Founder & Tech Lead
                            </h2>
                            <div className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800 backdrop-blur-sm">
                                <h3 className="text-xl font-bold text-blue-400 mb-1">Analytiq Solutions</h3>
                                <p className="text-sm text-slate-500 mb-4">Chennai, India | 12/2025 - Present</p>
                                <p className="text-slate-300 leading-relaxed">
                                    Directing end-to-end development of digital solutions. Completed <span className="text-white font-semibold">15+ projects within 4 months</span>, ensuring structured execution and timely delivery. Leading a 10-member team across development and design domains.
                                </p>
                            </div>
                        </motion.section>

                        <motion.section
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
                                <GraduationCap className="text-indigo-400" /> Education
                            </h2>
                            {education.map((edu, i) => (
                                <div key={i} className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800">
                                    <h3 className="text-lg font-bold text-slate-100">{edu.degree}</h3>
                                    <p className="text-indigo-400 text-sm mb-2">{edu.institution} | {edu.duration}</p>
                                    <p className="text-slate-400 text-sm">{edu.info}</p>
                                </div>
                            ))}
                        </motion.section>
                    </div>

                    {/* Right: Skills & Awards */}
                    <div className="space-y-12">
                        <motion.section
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-2xl font-bold mb-6">Expertise</h2>
                            <div className="space-y-4">
                                {skills.map((skill, index) => (
                                    <div key={index}>
                                        <div className="flex justify-between text-xs mb-1">
                                            <span className="text-slate-300">{skill.name}</span>
                                            <span className="text-slate-500">{skill.level}%</span>
                                        </div>
                                        <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                whileInView={{ width: `${skill.level}%` }}
                                                viewport={{ once: true }}
                                                transition={{ duration: 1 }}
                                                className="h-full bg-blue-500"
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.section>

                        <motion.section
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                                <Trophy className="text-yellow-500" size={24} /> Awards
                            </h2>
                            <ul className="space-y-3">
                                {achievements.map((item, i) => (
                                    <li key={i} className="text-sm text-slate-400 flex items-start gap-2">
                                        <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-1.5 shrink-0" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </motion.section>
                    </div>
                </div>

                {/* Projects Section */}
                <section id="projects" className="mb-32">
                    <h2 className="text-4xl font-bold mb-12 text-center text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-500">
                        Classified Projects
                    </h2>
                    <div className="grid md:grid-cols-3 gap-6">
                        {projects.map((project, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                onClick={() => setExpandedProject(expandedProject === i ? null : i)}
                                className="group p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-blue-500/40 transition-all cursor-pointer relative overflow-hidden flex flex-col"
                            >
                                <h3 className="text-xl font-bold mb-2 flex justify-between items-center text-slate-100">
                                    {project.title}
                                    <ChevronDown size={18} className={`duration-300 ${expandedProject === i ? 'rotate-180' : ''}`} />
                                </h3>
                                <p className="text-blue-500 text-xs font-mono mb-3">{project.date}</p>
                                <p className="text-slate-400 text-sm mb-4 leading-relaxed">{project.desc}</p>

                                <AnimatePresence>
                                    {expandedProject === i && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: 'auto', opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            className="overflow-hidden mb-4"
                                        >
                                            <p className="text-xs text-slate-300 border-l-2 border-blue-600 pl-3 py-1 bg-slate-950/50 rounded">
                                                {project.details}
                                            </p>
                                        </motion.div>
                                    )}
                                </AnimatePresence>

                                <div className="flex flex-wrap gap-2 mt-auto">
                                    {project.tech.map(t => (
                                        <span key={t} className="text-[10px] uppercase tracking-wider px-2 py-0.5 bg-slate-950 text-slate-400 rounded border border-slate-800">
                                            {t}
                                        </span>
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* Documentation / Publication */}
                <motion.section
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    className="mb-32 p-8 rounded-3xl bg-gradient-to-br from-blue-900/20 to-transparent border border-blue-500/20"
                >
                    <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                        <BookOpen className="text-blue-400" /> Featured Publication
                    </h2>
                    <h3 className="text-xl text-white mb-3">Analytiq Solutions: A Structured Approach to Digital Platform Development</h3>
                    <p className="text-slate-400 text-sm italic mb-4">GitHub Repository (Self-Published) • 11/2025</p>
                    <p className="text-slate-300 text-sm leading-relaxed max-w-4xl">
                        A documented case study outlining the vision, service architecture, and execution framework. Highlights structured project lifecycle management and scalable digital system implementation.
                    </p>
                </motion.section>

                {/* Contact */}
                <section id="contact" className="text-center pb-20">
                    <h2 className="text-4xl font-bold mb-6">Let's Connect</h2>
                    <p className="text-slate-400 mb-12 max-w-2xl mx-auto">
                        Ready to elevate your digital presence? Reach out for collaboration or technical consulting.
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center gap-6">
                        <a href="mailto:saiprashanthm18@gmail.com" className="flex items-center gap-4 px-8 py-4 bg-slate-900 rounded-2xl border border-slate-800 hover:border-blue-500/50 transition-all">
                            <Mail className="text-blue-400" />
                            <div className="text-left">
                                <p className="text-xs text-slate-500">Email Me</p>
                                <p className="font-medium">saiprashanthm18@gmail.com</p>
                            </div>
                        </a>
                        <a href="tel:9171113187" className="flex items-center gap-4 px-8 py-4 bg-slate-900 rounded-2xl border border-slate-800 hover:border-blue-500/50 transition-all">
                            <Phone className="text-indigo-400" />
                            <div className="text-left">
                                <p className="text-xs text-slate-500">Call Me</p>
                                <p className="font-medium">+91 9171113187</p>
                            </div>
                        </a>
                    </div>
                    <p className="mt-12 text-slate-600 text-sm">
                        Chennai, Tamil Nadu, India
                    </p>
                </section>
            </div>
        </div>
    );
}
