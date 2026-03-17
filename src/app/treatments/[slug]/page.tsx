"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { notFound } from "next/navigation";
import { use } from "react";
import {
    Check,
    ArrowLeft,
    Clock,
    Zap,
    ChevronRight,
    Sparkles,
    Shield,
    Users,
} from "lucide-react";
import { getTreatmentBySlug } from "@/lib/treatments-data";
import CTASection from "@/components/CTASection";
import { fadeUpVariants, staggerContainer } from "@/lib/utils";

export default function TreatmentDetailPage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const resolvedParams = use(params);
    const treatment = getTreatmentBySlug(resolvedParams.slug);

    if (!treatment) {
        notFound();
    }

    const heroRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: heroRef,
        offset: ["start start", "end start"],
    });
    const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
    const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

    const Icon = treatment.icon;

    return (
        <>
            {/* Hero Banner */}
            <section
                ref={heroRef}
                className="relative h-[70vh] min-h-[500px] overflow-hidden"
            >
                <motion.div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{
                        backgroundImage: `url('${treatment.heroImage}')`,
                        y: heroY,
                    }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/50 to-charcoal/20" />

                <motion.div
                    style={{ opacity: heroOpacity }}
                    className="relative h-full flex flex-col justify-end pb-16 px-6 lg:px-8 max-w-7xl mx-auto"
                >
                    {/* Back link */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                    >
                        <Link
                            href="/treatments"
                            className="inline-flex items-center gap-2 text-white/60 hover:text-white text-sm font-inter mb-6 transition-colors"
                        >
                            <ArrowLeft className="w-4 h-4" />
                            All Treatments
                        </Link>
                    </motion.div>

                    {/* Icon + Title */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                        className="flex items-center gap-4 mb-4"
                    >
                        <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 flex items-center justify-center">
                            <Icon className="w-7 h-7 text-gold" />
                        </div>
                        <div>
                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-playfair text-white font-bold">
                                {treatment.title}
                            </h1>
                        </div>
                    </motion.div>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="text-xl md:text-2xl text-white/70 font-inter font-light max-w-2xl"
                    >
                        {treatment.tagline}
                    </motion.p>

                    {/* Quick stats */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.6 }}
                        className="flex flex-wrap gap-6 mt-8"
                    >
                        <div className="flex items-center gap-2 text-white/60 text-sm font-inter">
                            <Clock className="w-4 h-4 text-gold" />
                            <span>{treatment.duration}</span>
                        </div>
                        <div className="flex items-center gap-2 text-white/60 text-sm font-inter">
                            <Zap className="w-4 h-4 text-gold" />
                            <span>{treatment.sessions}</span>
                        </div>
                    </motion.div>
                </motion.div>
            </section>

            {/* Overview Section */}
            <section className="section-padding">
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        variants={staggerContainer}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-50px" }}
                        className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start"
                    >
                        <motion.div variants={fadeUpVariants}>
                            <span className="text-xs tracking-[0.25em] text-gold uppercase font-inter font-medium">
                                Overview
                            </span>
                            <h2 className="mt-4 text-3xl md:text-4xl font-playfair text-charcoal font-bold leading-tight">
                                {treatment.title}
                            </h2>
                            <p className="mt-6 text-lg text-charcoal-light/70 leading-relaxed font-inter">
                                {treatment.overview}
                            </p>
                            <p className="mt-4 text-base text-charcoal-light/60 leading-relaxed font-inter">
                                {treatment.detailedDescription}
                            </p>
                        </motion.div>

                        <motion.div variants={fadeUpVariants}>
                            {/* Benefits */}
                            <div className="p-7 rounded-3xl bg-white border border-plum/5 shadow-sm">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="w-10 h-10 rounded-xl bg-plum/8 flex items-center justify-center">
                                        <Sparkles className="w-5 h-5 text-plum" />
                                    </div>
                                    <h3 className="text-xl font-playfair font-semibold text-charcoal">
                                        Key Benefits
                                    </h3>
                                </div>
                                <ul className="space-y-3">
                                    {treatment.benefits.map((benefit) => (
                                        <li
                                            key={benefit}
                                            className="flex items-start gap-3 text-sm text-charcoal-light/70 font-inter"
                                        >
                                            <Check className="w-4 h-4 text-plum shrink-0 mt-0.5" />
                                            {benefit}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* Sub-Treatments Section */}
            <section className="section-padding bg-white">
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        variants={fadeUpVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-50px" }}
                        className="text-center mb-12"
                    >
                        <span className="text-xs tracking-[0.25em] text-gold uppercase font-inter font-medium">
                            What We Offer
                        </span>
                        <h2 className="mt-4 text-3xl md:text-4xl font-playfair text-charcoal font-bold">
                            Treatments Under {treatment.title}
                        </h2>
                    </motion.div>

                    <motion.div
                        variants={staggerContainer}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-50px" }}
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                    >
                        {treatment.subTreatments.map((sub, index) => (
                            <motion.div
                                key={sub.name}
                                variants={fadeUpVariants}
                                className="group p-6 rounded-3xl bg-ivory border border-plum/5 hover:border-gold/30 hover:shadow-lg transition-all duration-400"
                            >
                                <div className="w-10 h-10 rounded-xl bg-plum/8 flex items-center justify-center mb-4 group-hover:bg-plum transition-all duration-300">
                                    <span className="text-sm font-bold text-plum group-hover:text-white transition-colors font-inter">
                                        {String(index + 1).padStart(2, "0")}
                                    </span>
                                </div>
                                <h3 className="text-lg font-playfair font-semibold text-charcoal mb-2">
                                    {sub.name}
                                </h3>
                                <p className="text-sm text-charcoal-light/60 font-inter leading-relaxed">
                                    {sub.description}
                                </p>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Process Section */}
            <section className="section-padding">
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        variants={staggerContainer}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-50px" }}
                        className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20"
                    >
                        {/* Process Steps */}
                        <motion.div variants={fadeUpVariants}>
                            <span className="text-xs tracking-[0.25em] text-gold uppercase font-inter font-medium">
                                How It Works
                            </span>
                            <h2 className="mt-4 text-3xl md:text-4xl font-playfair text-charcoal font-bold mb-8">
                                Our Process
                            </h2>

                            <div className="space-y-0">
                                {treatment.process.map((step, i) => (
                                    <div key={step} className="flex gap-4">
                                        {/* Timeline */}
                                        <div className="flex flex-col items-center">
                                            <div className="w-10 h-10 rounded-full bg-plum flex items-center justify-center shrink-0">
                                                <span className="text-sm font-bold text-white font-inter">
                                                    {i + 1}
                                                </span>
                                            </div>
                                            {i < treatment.process.length - 1 && (
                                                <div className="w-px h-12 bg-plum/15" />
                                            )}
                                        </div>
                                        {/* Content */}
                                        <div className="pb-8">
                                            <p className="text-base text-charcoal font-inter font-medium pt-2">
                                                {step}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>

                        {/* Ideal For + Gallery */}
                        <motion.div variants={fadeUpVariants} className="space-y-8">
                            {/* Ideal For */}
                            <div className="p-7 rounded-3xl bg-gradient-to-br from-plum to-plum-dark text-white">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center">
                                        <Users className="w-5 h-5 text-gold" />
                                    </div>
                                    <h3 className="text-xl font-playfair font-semibold">
                                        Ideal For
                                    </h3>
                                </div>
                                <ul className="space-y-3">
                                    {treatment.idealFor.map((item) => (
                                        <li
                                            key={item}
                                            className="flex items-start gap-3 text-sm text-white/80 font-inter"
                                        >
                                            <ChevronRight className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Gallery Preview */}
                            <div className="grid grid-cols-3 gap-3">
                                {treatment.galleryImages.map((img, i) => (
                                    <div
                                        key={i}
                                        className="relative aspect-square rounded-2xl overflow-hidden"
                                    >
                                        <div
                                            className="absolute inset-0 bg-cover bg-center hover:scale-105 transition-transform duration-500"
                                            style={{ backgroundImage: `url('${img}')` }}
                                        />
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* Quick Info Bar */}
            <section className="py-12 bg-white">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="flex items-center gap-4 p-5 rounded-2xl bg-ivory">
                            <div className="w-12 h-12 rounded-xl bg-plum/8 flex items-center justify-center">
                                <Clock className="w-5 h-5 text-plum" />
                            </div>
                            <div>
                                <p className="text-xs text-charcoal-light/50 font-inter uppercase tracking-wider">
                                    Duration
                                </p>
                                <p className="text-base font-medium text-charcoal font-inter">
                                    {treatment.duration}
                                </p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4 p-5 rounded-2xl bg-ivory">
                            <div className="w-12 h-12 rounded-xl bg-plum/8 flex items-center justify-center">
                                <Zap className="w-5 h-5 text-plum" />
                            </div>
                            <div>
                                <p className="text-xs text-charcoal-light/50 font-inter uppercase tracking-wider">
                                    Sessions
                                </p>
                                <p className="text-base font-medium text-charcoal font-inter">
                                    {treatment.sessions}
                                </p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4 p-5 rounded-2xl bg-ivory">
                            <div className="w-12 h-12 rounded-xl bg-plum/8 flex items-center justify-center">
                                <Shield className="w-5 h-5 text-plum" />
                            </div>
                            <div>
                                <p className="text-xs text-charcoal-light/50 font-inter uppercase tracking-wider">
                                    Technology
                                </p>
                                <p className="text-base font-medium text-charcoal font-inter">
                                    FDA Approved
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <CTASection
                title={`Interested in ${treatment.title}?`}
                subtitle="Book a consultation with our expert dermatologist to discuss your concerns and create a personalized treatment plan."
                buttonText="Book Consultation"
            />
        </>
    );
}
