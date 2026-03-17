"use client";

import { motion } from "framer-motion";
import {
    Award,
    Target,
    Lightbulb,
    Cpu,
    Heart,
    GraduationCap,
} from "lucide-react";
import CTASection from "@/components/CTASection";
import {
    fadeUpVariants,
    staggerContainer,
    slideInLeftVariants,
    slideInRightVariants,
} from "@/lib/utils";

const values = [
    {
        icon: Target,
        title: "Our Vision",
        description:
            "To be Vadodara's most trusted destination for advanced, evidence-based dermatological and aesthetic care — empowering every individual to feel confident in their skin.",
    },
    {
        icon: Lightbulb,
        title: "Our Mission",
        description:
            "To deliver world-class skin, hair, and aesthetic treatments through cutting-edge technology, continuous innovation, and deeply personalized patient care.",
    },
];

const philosophy = [
    {
        icon: Heart,
        title: "Patient-First Approach",
        description:
            "Every treatment begins with listening. We invest time to understand your concerns, expectations, and lifestyle before recommending any procedure.",
    },
    {
        icon: Award,
        title: "Clinical Excellence",
        description:
            "We adhere to the highest medical standards. Every protocol, product, and procedure is chosen for proven safety and efficacy.",
    },
    {
        icon: Cpu,
        title: "Technology-Driven",
        description:
            "From advanced laser systems to AI-powered skin diagnostics, we continuously invest in technology that delivers superior outcomes.",
    },
];

const equipment = [
    "Q-Switched Nd:YAG Laser",
    "Fractional CO2 Laser",
    "Diode Laser for Hair Removal",
    "PRP Centrifuge System",
    "Hydrafacial MD",
    "LED Phototherapy Panels",
    "Radiofrequency Skin Tightening",
    "Derma Pen Micro-needling System",
];

export default function AboutPage() {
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
                            About Us
                        </span>
                        <h1 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-playfair text-charcoal font-bold">
                            Our Story
                        </h1>
                        <p className="mt-4 text-lg text-charcoal-light/60 font-inter max-w-2xl mx-auto">
                            Where advanced medical dermatology meets the art of aesthetic transformation
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Founder / Doctor Profile */}
            <section className="section-padding bg-white">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <motion.div
                        variants={staggerContainer}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-50px" }}
                        className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center"
                    >
                        <motion.div
                            variants={slideInLeftVariants}
                            className="relative"
                        >
                            <div className="aspect-[4/5] rounded-3xl overflow-hidden bg-ivory">
                                <div
                                    className="w-full h-full bg-cover bg-center"
                                    style={{
                                        backgroundImage: `url('https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=800&auto=format&fit=crop')`,
                                    }}
                                />
                            </div>
                            <div className="absolute -bottom-6 -right-6 bg-plum text-white p-6 rounded-2xl shadow-xl">
                                <div className="flex items-center gap-3">
                                    <GraduationCap className="w-6 h-6 text-gold" />
                                    <div>
                                        <p className="text-sm font-semibold">10+ Years</p>
                                        <p className="text-xs text-white/70">Clinical Experience</p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div variants={slideInRightVariants}>
                            <span className="text-xs tracking-[0.25em] text-gold uppercase font-inter font-medium">
                                Meet Our Expert
                            </span>
                            <h2 className="mt-4 text-3xl md:text-4xl font-playfair text-charcoal font-bold leading-tight">
                                Driven by Passion,{" "}
                                <span className="text-gradient">Guided by Science</span>
                            </h2>
                            <p className="mt-5 text-charcoal-light/70 leading-relaxed font-inter">
                                Our founder — a qualified dermatologist with specialized training
                                in laser medicine and aesthetic dermatology — established MystiQ
                                Skin Clinic with a singular vision: to bring world-class
                                dermatological care to Vadodara.
                            </p>
                            <p className="mt-4 text-charcoal-light/70 leading-relaxed font-inter">
                                With advanced certification in cosmetic procedures and a
                                meticulous, evidence-based approach, every consultation is
                                thorough, every treatment plan personalized, and every outcome
                                measured against the highest clinical benchmarks.
                            </p>
                            <div className="mt-8 grid grid-cols-3 gap-6">
                                <div className="text-center">
                                    <span className="text-2xl font-playfair font-bold text-plum">5000+</span>
                                    <p className="text-xs text-charcoal-light/50 font-inter mt-1">Procedures</p>
                                </div>
                                <div className="text-center">
                                    <span className="text-2xl font-playfair font-bold text-plum">15+</span>
                                    <p className="text-xs text-charcoal-light/50 font-inter mt-1">Specializations</p>
                                </div>
                                <div className="text-center">
                                    <span className="text-2xl font-playfair font-bold text-plum">98%</span>
                                    <p className="text-xs text-charcoal-light/50 font-inter mt-1">Satisfaction</p>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* Vision & Mission */}
            <section className="section-padding">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <motion.div
                        variants={fadeUpVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-50px" }}
                        className="text-center mb-12"
                    >
                        <span className="text-xs tracking-[0.25em] text-gold uppercase font-inter font-medium">
                            What Drives Us
                        </span>
                        <h2 className="mt-4 text-3xl md:text-4xl font-playfair text-charcoal font-bold">
                            Vision & Mission
                        </h2>
                    </motion.div>

                    <motion.div
                        variants={staggerContainer}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-50px" }}
                        className="grid grid-cols-1 md:grid-cols-2 gap-6"
                    >
                        {values.map((value) => (
                            <motion.div
                                key={value.title}
                                variants={fadeUpVariants}
                                className="p-8 md:p-10 rounded-3xl bg-white border border-plum/5 card-hover"
                            >
                                <div className="w-14 h-14 rounded-2xl bg-plum/8 flex items-center justify-center mb-5">
                                    <value.icon className="w-6 h-6 text-plum" />
                                </div>
                                <h3 className="text-xl font-playfair font-semibold text-charcoal">
                                    {value.title}
                                </h3>
                                <p className="mt-3 text-charcoal-light/65 font-inter leading-relaxed">
                                    {value.description}
                                </p>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Clinic Philosophy */}
            <section className="section-padding bg-white">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <motion.div
                        variants={fadeUpVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-50px" }}
                        className="text-center mb-12"
                    >
                        <span className="text-xs tracking-[0.25em] text-gold uppercase font-inter font-medium">
                            Our Philosophy
                        </span>
                        <h2 className="mt-4 text-3xl md:text-4xl font-playfair text-charcoal font-bold">
                            What We Stand For
                        </h2>
                    </motion.div>

                    <motion.div
                        variants={staggerContainer}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-50px" }}
                        className="grid grid-cols-1 md:grid-cols-3 gap-6"
                    >
                        {philosophy.map((item) => (
                            <motion.div
                                key={item.title}
                                variants={fadeUpVariants}
                                className="text-center p-8 rounded-3xl bg-ivory card-hover"
                            >
                                <div className="w-14 h-14 rounded-2xl bg-plum/8 flex items-center justify-center mx-auto mb-5">
                                    <item.icon className="w-6 h-6 text-plum" />
                                </div>
                                <h3 className="text-lg font-playfair font-semibold text-charcoal">
                                    {item.title}
                                </h3>
                                <p className="mt-3 text-sm text-charcoal-light/65 font-inter leading-relaxed">
                                    {item.description}
                                </p>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Technology & Equipment */}
            <section className="section-padding">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <motion.div
                        variants={staggerContainer}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-50px" }}
                        className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center"
                    >
                        <motion.div variants={slideInLeftVariants}>
                            <span className="text-xs tracking-[0.25em] text-gold uppercase font-inter font-medium">
                                Our Technology
                            </span>
                            <h2 className="mt-4 text-3xl md:text-4xl font-playfair text-charcoal font-bold leading-tight">
                                State-of-the-Art Equipment
                            </h2>
                            <p className="mt-4 text-charcoal-light/70 leading-relaxed font-inter">
                                We invest in the most advanced, FDA-approved dermatological
                                equipment to ensure every treatment delivers maximum results
                                with minimal downtime.
                            </p>
                            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                                {equipment.map((item) => (
                                    <div
                                        key={item}
                                        className="flex items-center gap-2 text-sm font-inter text-charcoal-light/75"
                                    >
                                        <div className="w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
                                        {item}
                                    </div>
                                ))}
                            </div>
                        </motion.div>

                        <motion.div variants={slideInRightVariants}>
                            <div className="aspect-[4/3] rounded-3xl overflow-hidden">
                                <div
                                    className="w-full h-full bg-cover bg-center"
                                    style={{
                                        backgroundImage: `url('https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?q=80&w=800&auto=format&fit=crop')`,
                                    }}
                                />
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* Patient Care Commitment */}
            <section className="section-padding bg-plum text-white">
                <div className="max-w-4xl mx-auto px-6 lg:px-8">
                    <motion.div
                        variants={fadeUpVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-50px" }}
                        className="text-center"
                    >
                        <span className="text-xs tracking-[0.25em] text-gold uppercase font-inter font-medium">
                            Our Promise
                        </span>
                        <h2 className="mt-4 text-3xl md:text-4xl font-playfair font-bold leading-tight">
                            Patient Care Commitment
                        </h2>
                        <p className="mt-5 text-lg text-white/70 leading-relaxed font-inter max-w-2xl mx-auto">
                            At MystiQ, your comfort and confidence are our top priorities.
                            From the moment you walk in, you are treated with empathy,
                            transparency, and the highest standard of medical care. We believe
                            in informed consent, clear expectations, and results you can see
                            and feel.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* CTA */}
            <CTASection
                title="Ready to Begin Your Journey?"
                subtitle="Schedule a personalized consultation with our expert dermatologist today."
                buttonText="Book Your Consultation"
            />
        </>
    );
}
