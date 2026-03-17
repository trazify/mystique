"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LoadingScreen() {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setIsLoading(false), 1800);
        return () => clearTimeout(timer);
    }, []);

    return (
        <AnimatePresence>
            {isLoading && (
                <motion.div
                    className="loading-overlay"
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.6, ease: "easeInOut" }}
                >
                    <div className="flex flex-col items-center gap-6">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5 }}
                            className="text-center"
                        >
                            <h1 className="text-3xl md:text-4xl font-playfair text-plum font-bold tracking-wide">
                                MystiQ
                            </h1>
                            <p className="text-xs tracking-[0.35em] text-plum-light mt-1 font-inter uppercase">
                                Skin Clinic
                            </p>
                        </motion.div>
                        <div className="loading-spinner" />
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
