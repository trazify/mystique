"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
    Clock,
    ArrowUpRight,
    Sparkles,
} from "lucide-react";
import CTASection from "@/components/CTASection";
import { fadeUpVariants, staggerContainer } from "@/lib/utils";
import { treatmentDetails } from "@/lib/treatments-data";
import type { TreatmentDetail } from "@/lib/treatments-data";

function TreatmentPageCard({ treatment }: { treatment: TreatmentDetail }) {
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
        const rotateX = ((y - centerY) / centerY) * -6;
        const rotateY = ((x - centerX) / centerX) * 6;
        setTilt({ rotateX, rotateY });
    };

    const Icon = treatment.icon;

    return (
        <motion.div
            ref={cardRef}
            variants={fadeUpVariants}
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => {
                setTilt({ rotateX: 0, rotateY: 0 });
                setIsHovered(false);
            }}
            style={{
                transform: `perspective(800px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
                transition: "transform 0.15s ease-out, box-shadow 0.4s ease",
                boxShadow: isHovered
                    ? "0 0 30px rgba(108,46,142,0.2), 0 0 60px rgba(198,167,94,0.1), 0 20px 50px rgba(0,0,0,0.12)"
                    : "0 4px 20px rgba(0,0,0,0.06)",
            }}
            className="group relative h-80 overflow-hidden rounded-3xl cursor-pointer"
            data-magnetic
        >
            <Link href={`/treatments/${treatment.slug}`} className="block h-full">
                {/* Background */}
                <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-110"
                    style={{ backgroundImage: `url('${treatment.heroImage}')` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/30 to-charcoal/10 transition-opacity duration-500" />

                {/* Hover overlay */}
                <div
                    className="absolute inset-0 transition-all duration-500 ease-out"
                    style={{
                        background: isHovered
                            ? "linear-gradient(to top, rgba(108,46,142,0.85) 0%, rgba(108,46,142,0.4) 50%, rgba(108,46,142,0.15) 100%)"
                            : "transparent",
                    }}
                />

                {/* Glowing border */}
                <div
                    className="absolute inset-0 rounded-3xl transition-opacity duration-500 pointer-events-none"
                    style={{
                        border: "1.5px solid",
                        borderColor: isHovered
                            ? "rgba(198,167,94,0.5)"
                            : "rgba(255,255,255,0.08)",
                    }}
                />

                {/* Icon + duration badge */}
                <div className="absolute top-4 right-4 z-10 flex items-center gap-2">
                    <div
                        className="px-3 py-1.5 rounded-xl flex items-center gap-2 transition-all duration-500"
                        style={{
                            background: isHovered
                                ? "rgba(198,167,94,0.2)"
                                : "rgba(255,255,255,0.12)",
                            backdropFilter: "blur(12px)",
                            WebkitBackdropFilter: "blur(12px)",
                        }}
                    >
                        <Clock className="w-3 h-3 text-white/80" />
                        <span className="text-[10px] text-white/80 font-inter">
                            {treatment.duration}
                        </span>
                    </div>
                </div>

                {/* Icon badge — top left */}
                <div
                    className="absolute top-4 left-4 z-10 w-11 h-11 rounded-2xl flex items-center justify-center transition-all duration-500"
                    style={{
                        background: isHovered
                            ? "rgba(198,167,94,0.25)"
                            : "rgba(255,255,255,0.12)",
                        backdropFilter: "blur(12px)",
                        WebkitBackdropFilter: "blur(12px)",
                        transform: isHovered
                            ? "scale(1.15) rotate(-5deg)"
                            : "scale(1) rotate(0deg)",
                    }}
                >
                    <Icon
                        className="w-5 h-5 transition-colors duration-500"
                        style={{
                            color: isHovered ? "#C6A75E" : "rgba(255,255,255,0.8)",
                        }}
                    />
                </div>

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6 z-10">
                    <h3
                        className="text-xl font-playfair font-bold text-white mb-1 transition-transform duration-500"
                        style={{
                            transform: isHovered ? "translateY(-8px)" : "translateY(0)",
                        }}
                    >
                        {treatment.title}
                    </h3>

                    {/* Sub-treatment count */}
                    <div
                        className="flex items-center gap-2 text-white/50 text-xs font-inter mb-2 transition-all duration-500"
                        style={{
                            transform: isHovered ? "translateY(-6px)" : "translateY(0)",
                        }}
                    >
                        <Sparkles className="w-3 h-3" />
                        <span>
                            {treatment.subTreatments.length} treatments available
                        </span>
                    </div>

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
                            {treatment.overview.slice(0, 120)}...
                        </p>
                    </div>

                    {/* CTA */}
                    <div
                        className="flex items-center gap-2 transition-all duration-500"
                        style={{
                            opacity: isHovered ? 1 : 0,
                            transform: isHovered ? "translateY(0)" : "translateY(8px)",
                        }}
                    >
                        <span className="text-sm font-medium text-gold font-inter">
                            View Details
                        </span>
                        <ArrowUpRight className="w-4 h-4 text-gold" />
                    </div>
                </div>
            </Link>
        </motion.div>
    );
}

export default function TreatmentsPage() {
    return (
        <>
            {/* Page Header */}
            <section className="relative pt-32 pb-20 overflow-hidden">
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-20 right-[10%] w-80 h-80 bg-plum/5 rounded-full blur-[100px]" />
                    <div className="absolute bottom-0 left-[5%] w-64 h-64 bg-gold/5 rounded-full blur-[80px]" />
                </div>
                <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-center"
                    >
                        <span className="text-xs tracking-[0.25em] text-gold uppercase font-inter font-medium">
                            Our Treatments
                        </span>
                        <h1 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-playfair text-charcoal font-bold">
                            Expert Care, Real Results
                        </h1>
                        <p className="mt-4 text-lg text-charcoal-light/60 font-inter max-w-2xl mx-auto">
                            Explore our comprehensive range of dermatological and aesthetic
                            treatments designed to transform your skin
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Treatment Grid */}
            <section className="section-padding bg-white pt-0">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <motion.div
                        variants={staggerContainer}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-50px" }}
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
                    >
                        {treatmentDetails.map((treatment) => (
                            <TreatmentPageCard
                                key={treatment.slug}
                                treatment={treatment}
                            />
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* CTA */}
            <CTASection
                title="Not Sure Which Treatment Is Right For You?"
                subtitle="Our expert dermatologist will assess your concerns and recommend the best plan."
                buttonText="Get Expert Advice"
            />
        </>
    );
}
