"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Tag, Calendar, ArrowRight, Sparkles } from "lucide-react";
import CTASection from "@/components/CTASection";
import { fadeUpVariants, staggerContainer } from "@/lib/utils";

const offers = [
    {
        id: "new-patient",
        title: "New Patient Welcome Offer",
        description:
            "Your first consultation is on us. Meet our expert dermatologist, get a comprehensive skin analysis, and receive a personalized treatment plan — completely free.",
        discount: "FREE",
        badge: "First Visit",
        originalPrice: "₹1,500",
        offerPrice: "₹0",
        validity: "Valid for first-time patients",
        highlight: true,
    },
    {
        id: "laser-bundle",
        title: "Laser Treatment Package",
        description:
            "Book a course of 6 laser sessions and save 20%. Includes pre and post-treatment skincare guidance at no extra cost.",
        discount: "20% OFF",
        badge: "Best Value",
        originalPrice: "₹30,000",
        offerPrice: "₹24,000",
        validity: "Valid until March 31, 2026",
        highlight: false,
    },
    {
        id: "prp-combo",
        title: "PRP Hair Combo",
        description:
            "Combine PRP therapy with our mesotherapy booster for enhanced hair restoration results at a special bundled price.",
        discount: "15% OFF",
        badge: "Combo Deal",
        originalPrice: "₹18,000",
        offerPrice: "₹15,300",
        validity: "Valid until April 15, 2026",
        highlight: false,
    },
    {
        id: "bridal-glow",
        title: "Bridal Glow Package",
        description:
            "A curated 3-month pre-bridal skin transformation package including HydraFacials, chemical peels, and LED sessions for radiant wedding-day skin.",
        discount: "25% OFF",
        badge: "Bridal Special",
        originalPrice: "₹40,000",
        offerPrice: "₹30,000",
        validity: "Book 3 months before your wedding",
        highlight: true,
    },
    {
        id: "undereye-special",
        title: "Under Eye Revive",
        description:
            "Special pricing on our popular under-eye dark circle and puffiness treatment. Look rested and refreshed in just 2 sessions.",
        discount: "₹2,000 OFF",
        badge: "Popular",
        originalPrice: "₹10,000",
        offerPrice: "₹8,000",
        validity: "Valid until March 31, 2026",
        highlight: false,
    },
    {
        id: "referral",
        title: "Refer & Reward",
        description:
            "Refer a friend to MystiQ and both of you receive ₹1,000 off your next treatment. Spread the glow!",
        discount: "₹1,000",
        badge: "Referral",
        originalPrice: "",
        offerPrice: "₹1,000 credit each",
        validity: "Ongoing offer — no expiry",
        highlight: false,
    },
];

export default function OffersPage() {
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
                            Special Offers
                        </span>
                        <h1 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-playfair text-charcoal font-bold">
                            Exclusive Offers
                        </h1>
                        <p className="mt-4 text-lg text-charcoal-light/60 font-inter max-w-2xl mx-auto">
                            Premium treatments at exceptional value. Because luxury skincare should be accessible.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Offers Grid */}
            <section className="section-padding bg-white pt-0">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <motion.div
                        variants={staggerContainer}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-50px" }}
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                    >
                        {offers.map((offer) => (
                            <motion.div
                                key={offer.id}
                                variants={fadeUpVariants}
                                className={`relative overflow-hidden rounded-3xl p-6 md:p-7 card-hover ${offer.highlight
                                        ? "bg-plum text-white"
                                        : "bg-ivory border border-plum/5"
                                    }`}
                            >
                                {/* Badge */}
                                <div className="flex items-center justify-between mb-5">
                                    <span
                                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium tracking-wide ${offer.highlight
                                                ? "bg-white/15 text-white"
                                                : "bg-plum/8 text-plum"
                                            }`}
                                    >
                                        <Tag className="w-3 h-3" />
                                        {offer.badge}
                                    </span>
                                    <span
                                        className={`text-lg font-bold font-playfair ${offer.highlight ? "text-gold" : "text-gold-dark"
                                            }`}
                                    >
                                        {offer.discount}
                                    </span>
                                </div>

                                <h3
                                    className={`text-xl font-playfair font-semibold mb-3 ${offer.highlight ? "text-white" : "text-charcoal"
                                        }`}
                                >
                                    {offer.title}
                                </h3>
                                <p
                                    className={`text-sm leading-relaxed font-inter mb-5 ${offer.highlight
                                            ? "text-white/70"
                                            : "text-charcoal-light/65"
                                        }`}
                                >
                                    {offer.description}
                                </p>

                                {/* Pricing */}
                                {offer.originalPrice && (
                                    <div className="flex items-baseline gap-3 mb-4">
                                        <span
                                            className={`text-2xl font-playfair font-bold ${offer.highlight ? "text-white" : "text-plum"
                                                }`}
                                        >
                                            {offer.offerPrice}
                                        </span>
                                        <span
                                            className={`text-sm line-through ${offer.highlight
                                                    ? "text-white/40"
                                                    : "text-charcoal-light/40"
                                                }`}
                                        >
                                            {offer.originalPrice}
                                        </span>
                                    </div>
                                )}

                                {!offer.originalPrice && (
                                    <div className="mb-4">
                                        <span
                                            className={`text-xl font-playfair font-bold ${offer.highlight ? "text-white" : "text-plum"
                                                }`}
                                        >
                                            {offer.offerPrice}
                                        </span>
                                    </div>
                                )}

                                {/* Validity */}
                                <div
                                    className={`flex items-center gap-2 text-xs font-inter mb-5 ${offer.highlight
                                            ? "text-white/50"
                                            : "text-charcoal-light/45"
                                        }`}
                                >
                                    <Calendar className="w-3.5 h-3.5" />
                                    {offer.validity}
                                </div>

                                {/* CTA */}
                                <Link
                                    href="/contact"
                                    className={`inline-flex items-center gap-2 text-sm font-medium transition-all duration-300 group ${offer.highlight
                                            ? "text-gold hover:text-gold-light"
                                            : "text-plum hover:text-plum-dark"
                                        }`}
                                >
                                    <span>Claim Offer</span>
                                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </Link>

                                {/* Decorative sparkle for highlight cards */}
                                {offer.highlight && (
                                    <Sparkles className="absolute top-5 right-5 w-5 h-5 text-white/10" />
                                )}
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Terms note */}
            <section className="pb-12">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <p className="text-center text-xs text-charcoal-light/40 font-inter">
                        * All offers are subject to terms and conditions. Consultation with our dermatologist is required before any treatment.
                        Offers cannot be combined with other promotions.
                    </p>
                </div>
            </section>

            {/* CTA */}
            <CTASection
                title="Questions About Our Offers?"
                subtitle="Our team is here to help you choose the right package for your needs and budget."
                buttonText="Contact Us"
            />
        </>
    );
}
