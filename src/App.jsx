import React, { useState, useEffect } from 'react';
import { Terminal, Briefcase } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ExecutiveMode from './components/ExecutiveMode';
import HackerMode from './components/HackerMode';
import HackerLoading from './components/HackerLoading';

function App() {
    const [isHackerMode, setIsHackerMode] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        if (isHackerMode) {
            document.body.className = 'hacker-mode';
        } else {
            document.body.className = 'executive-mode';
        }
    }, [isHackerMode]);

    const handleToggle = () => {
        if (!isHackerMode) {
            setIsLoading(true);
        } else {
            setIsHackerMode(false);
        }
    };

    const onLoadingComplete = () => {
        setIsLoading(false);
        setIsHackerMode(true);
    };

    return (
        <>
            <AnimatePresence>
                {isLoading && <HackerLoading onComplete={onLoadingComplete} />}
            </AnimatePresence>

            <div className="fixed top-4 right-4 sm:top-6 sm:right-8 z-[9999] flex items-center gap-2 sm:gap-3 bg-black/50 backdrop-blur-xl p-2 sm:p-3 rounded-full border border-gray-700/50 shadow-2xl">
                <span className={`text-xs sm:text-sm font-semibold flex items-center gap-1 sm:gap-2 transition-colors duration-300 ${!isHackerMode ? 'text-blue-400' : 'text-gray-500'}`}>
                    <Briefcase size={14} className="sm:w-4 sm:h-4" /> Exec
                </span>
                <button
                    onClick={handleToggle}
                    className={`w-12 h-6 sm:w-16 sm:h-8 rounded-full relative transition-colors duration-500 ${isHackerMode ? 'bg-[#0f0]/20 border border-[#0f0]/50' : 'bg-blue-600/20 border border-blue-500/50'}`}
                >
                    <motion.div
                        layout
                        className={`w-4 h-4 sm:w-6 sm:h-6 rounded-full absolute top-[3px] sm:top-[3px] shadow-sm ${isHackerMode ? 'bg-[#0f0]' : 'bg-blue-500'}`}
                        initial={false}
                        animate={{
                            left: isHackerMode ? 'calc(100% - 1.25rem)' : '0.25rem'
                        }}
                        transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                </button>
                <span className={`text-xs sm:text-sm font-semibold flex items-center gap-1 sm:gap-2 transition-colors duration-300 ${isHackerMode ? 'text-[#0f0]' : 'text-gray-500'}`}>
                    <Terminal size={14} className="sm:w-4 sm:h-4" /> Hacker
                </span>
            </div>

            {isHackerMode ? <HackerMode /> : <ExecutiveMode />}
        </>
    );
}

export default App;
