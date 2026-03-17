"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function ScrollProgress() {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            const totalHeight =
                document.documentElement.scrollHeight - window.innerHeight;
            const scrollPosition = window.scrollY;
            setProgress(totalHeight > 0 ? (scrollPosition / totalHeight) * 100 : 0);
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <motion.div
            className="fixed top-0 left-0 right-0 h-[3px] z-[60] origin-left"
            style={{
                background:
                    "linear-gradient(90deg, #6C2E8E 0%, #C6A75E 50%, #8B4DAF 100%)",
                scaleX: progress / 100,
            }}
            initial={{ scaleX: 0 }}
        />
    );
}
