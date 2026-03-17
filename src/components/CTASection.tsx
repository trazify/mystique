"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { fadeUpVariants } from "@/lib/utils";

interface CTASectionProps {
    title?: string;
    subtitle?: string;
    buttonText?: string;
    buttonHref?: string;
}

export default function CTASection({
    title = "Healthy, Radiant Skin Starts Here",
    subtitle = "Take the first step toward your best skin. Our expert dermatologist is ready to create a personalized treatment plan for you.",
    buttonText = "Schedule Your Visit",
    buttonHref = "/contact",
}: CTASectionProps) {
    return (
        <section className="section-padding relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 right-0 w-96 h-96 bg-plum/5 rounded-full blur-[100px]" />
                <div className="absolute bottom-0 left-0 w-80 h-80 bg-gold/5 rounded-full blur-[80px]" />
            </div>

            <motion.div
                variants={fadeUpVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                className="relative max-w-3xl mx-auto text-center"
            >
                <h2 className="text-3xl md:text-5xl font-playfair text-charcoal font-bold leading-tight">
                    {title}
                </h2>
                <p className="mt-5 text-base md:text-lg text-charcoal-light/70 font-inter leading-relaxed max-w-xl mx-auto">
                    {subtitle}
                </p>
                <motion.div
                    className="mt-8"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                >
                    <Link href={buttonHref} className="btn-primary text-base px-10 py-4 inline-block pulse-glow">
                        <span>{buttonText}</span>
                    </Link>
                </motion.div>
            </motion.div>
        </section>
    );
}
