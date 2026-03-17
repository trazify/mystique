"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { fadeUpVariants, staggerContainer } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

interface TreatmentCardProps {
    title: string;
    description: string;
    image: string;
    icon: LucideIcon;
    href?: string;
}

export default function TreatmentCard({
    title,
    description,
    image,
    icon: Icon,
    href = "/treatments",
}: TreatmentCardProps) {
    const cardRef = useRef<HTMLDivElement>(null);
    const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
    const [isHovered, setIsHovered] = useState(false);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -8;
        const rotateY = ((x - centerX) / centerX) * 8;
        setTilt({ rotateX, rotateY });
    };

    const handleMouseLeave = () => {
        setTilt({ rotateX: 0, rotateY: 0 });
        setIsHovered(false);
    };

    return (
        <motion.div
            ref={cardRef}
            variants={fadeUpVariants}
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={handleMouseLeave}
            style={{
                transform: `perspective(800px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
                transition: "transform 0.15s ease-out, box-shadow 0.4s ease",
                boxShadow: isHovered
                    ? "0 0 30px rgba(108, 46, 142, 0.2), 0 0 60px rgba(198, 167, 94, 0.1), 0 20px 50px rgba(0,0,0,0.12)"
                    : "0 4px 20px rgba(0,0,0,0.06)",
            }}
            className="group relative h-80 overflow-hidden rounded-3xl cursor-pointer"
            data-magnetic
        >
            <Link href={href} className="block h-full">
                {/* Background Image */}
                <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-110"
                    style={{ backgroundImage: `url('${image}')` }}
                />

                {/* Default dark gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/30 to-charcoal/10 transition-opacity duration-500" />

                {/* Hover glassmorphism overlay sliding up */}
                <div
                    className="absolute inset-0 transition-all duration-500 ease-out"
                    style={{
                        background: isHovered
                            ? "linear-gradient(to top, rgba(108, 46, 142, 0.85) 0%, rgba(108, 46, 142, 0.4) 50%, rgba(108, 46, 142, 0.15) 100%)"
                            : "transparent",
                    }}
                />

                {/* Glowing border ring */}
                <div
                    className="absolute inset-0 rounded-3xl transition-opacity duration-500 pointer-events-none"
                    style={{
                        border: "1.5px solid",
                        borderColor: isHovered
                            ? "rgba(198, 167, 94, 0.5)"
                            : "rgba(255,255,255,0.08)",
                    }}
                />

                {/* Icon badge — top right */}
                <div
                    className="absolute top-4 right-4 z-10 w-11 h-11 rounded-2xl flex items-center justify-center transition-all duration-500"
                    style={{
                        background: isHovered
                            ? "rgba(198, 167, 94, 0.25)"
                            : "rgba(255,255,255,0.12)",
                        backdropFilter: "blur(12px)",
                        WebkitBackdropFilter: "blur(12px)",
                        transform: isHovered ? "scale(1.15) rotate(-5deg)" : "scale(1) rotate(0deg)",
                    }}
                >
                    <Icon
                        className="w-5 h-5 transition-colors duration-500"
                        style={{ color: isHovered ? "#C6A75E" : "rgba(255,255,255,0.8)" }}
                    />
                </div>

                {/* Content — bottom */}
                <div className="absolute bottom-0 left-0 right-0 p-6 z-10">
                    <h3
                        className="text-xl font-playfair font-bold text-white mb-1 transition-transform duration-500"
                        style={{
                            transform: isHovered ? "translateY(-8px)" : "translateY(0)",
                        }}
                    >
                        {title}
                    </h3>

                    {/* Description — slides up on hover */}
                    <div
                        className="overflow-hidden transition-all duration-500 ease-out"
                        style={{
                            maxHeight: isHovered ? "80px" : "0px",
                            opacity: isHovered ? 1 : 0,
                            transform: isHovered ? "translateY(0)" : "translateY(12px)",
                        }}
                    >
                        <p className="text-sm text-white/75 font-inter leading-relaxed mb-3">
                            {description}
                        </p>
                    </div>

                    {/* CTA arrow */}
                    <div
                        className="flex items-center gap-2 transition-all duration-500"
                        style={{
                            opacity: isHovered ? 1 : 0,
                            transform: isHovered ? "translateY(0)" : "translateY(8px)",
                        }}
                    >
                        <span className="text-sm font-medium text-gold font-inter">
                            Explore
                        </span>
                        <ArrowUpRight className="w-4 h-4 text-gold" />
                    </div>
                </div>
            </Link>
        </motion.div>
    );
}

export function TreatmentGrid({ children }: { children: React.ReactNode }) {
    return (
        <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
        >
            {children}
        </motion.div>
    );
}
