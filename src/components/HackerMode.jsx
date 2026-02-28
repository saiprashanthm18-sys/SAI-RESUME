import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const COMMANDS = {
    'help': 'Available commands: whoami, load skills, open missions, init analytiq, edu, connect, clear',
    'whoami': 'Identity: Sai Prashanth M.\nRole: Web and App Developer | Founder & Technical Lead\nLocation: Chennai, Tamil Nadu.\nDescription: I combine strong engineering fundamentals with advanced AI-assisted development to build efficient, scalable digital systems. Specializing in UI/UX architecture and system design.',
    'load skills': '[=============================] 100%\n> ReactJS (Frontend Development)\n> UI/UX Design Principles\n> Responsive Web Design\n> JavaScript & AI Tools\n> Database & System Design',
    'open missions': 'Accessing classified records...\n----------------------\n[MISSION 01] RenewTrack AI - Intelligent sustainability monitoring\n[MISSION 02] EduPredict AI - AI-Based Dropout Prediction & Counseling\n[MISSION 03] Analytiq Projects - 15+ delivery cycles completed',
    'init analytiq': 'Booting Analytiq Solutions Mainframe...\nSTATUS: ONLINE\nLEADERSHIP: 10-member team\nDELIVERABLES: 15+ Enterprise-level projects in 4 months\nSERVICES: Full-Stack Dev, UI/UX Engineering, SEO Optimization',
    'edu': 'Accessing academic records...\nINSTITUTION: St. Joseph College of Engineering\nDEGREE: Bachelor of Engineering in CSE\nCGPA: 8.41/10\nSTATUS: Active (Expected 2028)',
    'connect': 'Establishing secure channel...\n[PHONE] > +91 9171113187\n[EMAIL] > saiprashanthm18@gmail.com\n[LINKEDIN] > linkedin.com/in/sai-prashanth-m-m-sjce\nTransmission end.',
};

export default function HackerMode() {
    const [history, setHistory] = useState([
        { type: 'output', content: 'INITIALIZING SYSTEM...' },
        { type: 'output', content: 'SECURING CONNECTION...' },
        { type: 'output', content: 'ACCESS GRANTED. TYPE "help" TO BEGIN.' }
    ]);
    const [input, setInput] = useState('');
    const [xp, setXp] = useState(0);
    const bottomRef = useRef(null);

    useEffect(() => {
        // Scroll to bottom whenever history changes
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [history]);

    const handleCommand = (e) => {
        if (e.key === 'Enter') {
            const cmd = input.trim().toLowerCase();

            const newHistory = [...history, { type: 'input', content: input }];

            if (cmd === 'clear') {
                setHistory([]);
            } else if (COMMANDS[cmd]) {
                newHistory.push({ type: 'output', content: COMMANDS[cmd] });
                setXp(prev => prev + 250);
            } else if (cmd !== '') {
                newHistory.push({ type: 'error', content: `Command not found: ${cmd}` });
            }

            if (cmd !== 'clear') {
                setHistory(newHistory);
            }

            setInput('');
        }
    };

    return (
        <div className="h-screen w-full bg-[#050505] text-[#0f0] font-mono overflow-hidden relative selection:bg-[#0f0] selection:text-black flex flex-col pt-16 sm:pt-0">
            <div className="matrix-bg" />
            <div className="scanline" />

            {/* Header Info */}
            <header className="absolute top-0 left-0 w-full p-4 border-b border-[#0f0]/30 bg-black/80 z-20 flex justify-between items-center text-sm md:text-base hidden sm:flex">
                <div className="flex gap-6">
                    <span><span className="text-[#0f0]/60 mr-2">SYS:</span>SAI.OS v4.2.0</span>
                    <span><span className="text-[#0f0]/60 mr-2">LOC:</span>12.9716° N, 80.2454° E</span>
                </div>
                <div className="animate-pulse flex items-center gap-2">
                    <div className="w-2 h-2 bg-[#0f0] rounded-full" />
                    SECURE_ENCRYPTION_ACTIVE
                </div>
                <div className="flex gap-6">
                    <span><span className="text-[#0f0]/60 mr-2">STATUS:</span>ELITE</span>
                    <span><span className="text-[#0f0]/60 mr-2">XP:</span>{xp}</span>
                </div>
            </header>

            {/* Mobile Header Info */}
            <div className="absolute top-0 w-full p-2 border-b border-[#0f0]/30 text-[10px] flex justify-between sm:hidden z-20 bg-black/90">
                <span>SAI.OS:V4.2</span>
                <span className="animate-pulse">_ENCRYPTED_</span>
                <span>XP:{xp}</span>
            </div>

            <div className="relative z-10 flex-1 flex p-4 sm:p-8 pt-6 sm:pt-24 pb-4">
                <div className="flex-1 border border-[#0f0]/50 bg-black/70 backdrop-blur-md p-4 rounded-sm overflow-y-auto w-full max-w-6xl mx-auto shadow-[0_0_30px_rgba(0,255,0,0.1)] custom-terminal-scroll">

                    <div className="flex flex-col min-h-full">
                        {/* Output History */}
                        <div className="space-y-3">
                            <AnimatePresence>
                                {history.map((line, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        className={`${line.type === 'error' ? 'text-red-500' : ''} whitespace-pre-wrap leading-relaxed`}
                                    >
                                        {line.type === 'input' ? (
                                            <div><span className="text-[#0f0]/70">guest@sai-terminal:~$</span> <span className="text-white">{line.content}</span></div>
                                        ) : (
                                            <div className={line.type === 'error' ? 'text-red-500' : 'text-[#0f0]/90 font-light'}>{line.content}</div>
                                        )}
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        </div>

                        {/* Input Line */}
                        <div className="flex items-center mt-auto pt-6 border-t border-[#0f0]/10 mt-6 pb-2">
                            <span className="text-[#0f0]/70 mr-3 shrink-0 font-bold">guest@sai-terminal:~$</span>
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={handleCommand}
                                className="bg-transparent border-none outline-none flex-1 text-[#0f0] font-mono shadow-none focus:ring-0 w-full min-w-0"
                                autoFocus
                                spellCheck="false"
                                autoComplete="off"
                            />
                        </div>
                        {/* Dedicated scroll anchor */}
                        <div ref={bottomRef} className="h-4" />
                    </div>

                </div>
            </div>

            <div className="fixed inset-0 pointer-events-none z-50 mix-blend-screen opacity-[0.03] overflow-hidden">
                <div className="w-full h-full bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] animate-glitch" />
            </div>
        </div>
    );
}
