import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const HackerLoading = ({ onComplete }) => {
    const [progress, setProgress] = useState(0);
    const [status, setStatus] = useState('INITIALIZING OVERRIDE...');

    useEffect(() => {
        const statuses = [
            'INITIALIZING OVERRIDE...',
            'BYPASSING FIREWALL...',
            'DECRYPTING SYSTEM ASSETS...',
            'INJECTING NEURAL INTERFACE...',
            'ESTABLISHING SECURE TUNNEL...',
            'ACCESS GRANTED.'
        ];

        const interval = setInterval(() => {
            setProgress(prev => {
                if (prev >= 100) {
                    clearInterval(interval);
                    setTimeout(onComplete, 500);
                    return 100;
                }
                const next = prev + Math.random() * 5;

                // Update status based on progress
                const statusIdx = Math.min(Math.floor((next / 100) * statuses.length), statuses.length - 1);
                setStatus(statuses[statusIdx]);

                return next > 100 ? 100 : next;
            });
        }, 150); // Around 3-5 seconds to reach 100%

        return () => clearInterval(interval);
    }, [onComplete]);

    return (
        <div className="fixed inset-0 z-[10000] bg-black flex flex-col items-center justify-center font-mono text-[#0f0] p-6 text-center">
            <div className="matrix-bg opacity-20" />
            <div className="scanline" />

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="max-w-md w-full relative z-10"
            >
                <div className="text-xl mb-8 tracking-widest animate-pulse">
                    {status}
                </div>

                <div className="w-full h-4 bg-[#0f0]/10 border border-[#0f0]/30 rounded-full overflow-hidden mb-4 relative">
                    <motion.div
                        className="h-full bg-[#0f0] shadow-[0_0_15px_rgba(0,255,0,0.5)]"
                        style={{ width: `${progress}%` }}
                    />
                </div>

                <div className="flex justify-between text-sm">
                    <span>{progress.toFixed(0)}%</span>
                    <span>SAI_OS_V4.2.0</span>
                </div>

                <div className="mt-12 text-xs text-[#0f0]/40 grid grid-cols-2 gap-x-8 gap-y-2 text-left">
                    <div>{'>'} MEM_ADDR: 0x4F2A</div>
                    <div>{'>'} THREAD_ID: 9171</div>
                    <div>{'>'} DATA_PKT: RECVD</div>
                    <div>{'>'} ENCRYPT: AES-256</div>
                </div>
            </motion.div>
        </div>
    );
};

export default HackerLoading;
