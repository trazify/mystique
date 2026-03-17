"use client";

import { motion } from "framer-motion";
import {
    Phone,
    Mail,
    MapPin,
    Clock,
    MessageCircle,
    Calendar,
} from "lucide-react";
import ContactForm from "@/components/ContactForm";
import {
    fadeUpVariants,
    staggerContainer,
    slideInLeftVariants,
    slideInRightVariants,
} from "@/lib/utils";

const contactInfo = [
    {
        icon: Calendar,
        title: "Consultation",
        detail: "On Appointment Only",
        subdetail: "Walk-ins subject to availability",
    },
    {
        icon: Clock,
        title: "Working Hours",
        detail: "Mon – Sun: 10:00 AM – 7:00 PM",
        subdetail: "Including weekends & holidays",
    },
    {
        icon: Phone,
        title: "Call Us",
        detail: "0265 353 0375",
        href: "tel:02653530375",
        subdetail: "Landline — during working hours",
    },
    {
        icon: MessageCircle,
        title: "WhatsApp",
        detail: "+91 704 153 0375",
        href: "https://wa.me/917041530375",
        subdetail: "Quick response — preferred",
    },
    {
        icon: Mail,
        title: "Email",
        detail: "mystiq.brd@gmail.com",
        href: "mailto:mystiq.brd@gmail.com",
        subdetail: "For inquiries and records",
    },
    {
        icon: MapPin,
        title: "Location",
        detail: "Vadodara, Gujarat, India",
        subdetail: "Exact address shared on booking",
    },
];

export default function ContactPage() {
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
                            Get In Touch
                        </span>
                        <h1 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-playfair text-charcoal font-bold">
                            Contact Us
                        </h1>
                        <p className="mt-4 text-lg text-charcoal-light/60 font-inter max-w-2xl mx-auto">
                            Ready to begin your skincare journey? Reach out to schedule your personalized consultation.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Contact Grid */}
            <section className="section-padding bg-white pt-0">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <motion.div
                        variants={staggerContainer}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-50px" }}
                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
                    >
                        {contactInfo.map((item) => (
                            <motion.div
                                key={item.title}
                                variants={fadeUpVariants}
                                className="p-5 rounded-2xl bg-ivory border border-plum/5 hover:border-plum/10 
                           hover:shadow-md transition-all duration-300"
                            >
                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 rounded-xl bg-plum/8 flex items-center justify-center shrink-0">
                                        <item.icon className="w-4 h-4 text-plum" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-charcoal-light/50 font-inter uppercase tracking-wider mb-1">
                                            {item.title}
                                        </p>
                                        {item.href ? (
                                            <a
                                                href={item.href}
                                                target={item.href.startsWith("http") ? "_blank" : undefined}
                                                rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                                                className="text-base font-medium text-charcoal hover:text-plum transition-colors font-inter"
                                            >
                                                {item.detail}
                                            </a>
                                        ) : (
                                            <p className="text-base font-medium text-charcoal font-inter">
                                                {item.detail}
                                            </p>
                                        )}
                                        <p className="text-xs text-charcoal-light/40 font-inter mt-0.5">
                                            {item.subdetail}
                                        </p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Form & Map */}
            <section className="section-padding">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <motion.div
                        variants={staggerContainer}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-50px" }}
                        className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16"
                    >
                        {/* Contact Form */}
                        <motion.div variants={slideInLeftVariants}>
                            <span className="text-xs tracking-[0.25em] text-gold uppercase font-inter font-medium">
                                Send a Message
                            </span>
                            <h2 className="mt-4 text-2xl md:text-3xl font-playfair text-charcoal font-bold mb-6">
                                Book Your Consultation
                            </h2>
                            <ContactForm />
                        </motion.div>

                        {/* Map */}
                        <motion.div variants={slideInRightVariants} className="flex flex-col">
                            <span className="text-xs tracking-[0.25em] text-gold uppercase font-inter font-medium">
                                Find Us
                            </span>
                            <h2 className="mt-4 text-2xl md:text-3xl font-playfair text-charcoal font-bold mb-6">
                                Our Location
                            </h2>
                            <div className="flex-1 min-h-[350px] rounded-3xl overflow-hidden border border-plum/5">
                                <iframe
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d118113.68936796783!2d73.09657695000001!3d22.307159200000002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395fc8ab91a3ddab%3A0xac39d3bfe1473fb8!2sVadodara%2C%20Gujarat!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0, minHeight: "350px" }}
                                    allowFullScreen
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                    title="MystiQ Skin Clinic Location - Vadodara"
                                    className="w-full h-full"
                                />
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* WhatsApp Quick Contact */}
            <section className="section-padding bg-plum text-white">
                <div className="max-w-3xl mx-auto px-6 lg:px-8 text-center">
                    <motion.div
                        variants={fadeUpVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-50px" }}
                    >
                        <MessageCircle className="w-10 h-10 text-gold mx-auto mb-4" />
                        <h2 className="text-2xl md:text-3xl font-playfair font-bold">
                            Prefer WhatsApp?
                        </h2>
                        <p className="mt-3 text-white/60 font-inter max-w-lg mx-auto">
                            Send us a message directly on WhatsApp for the quickest response.
                            We typically reply within 30 minutes during working hours.
                        </p>
                        <motion.a
                            href="https://wa.me/917041530375?text=Hi%20MystiQ%2C%20I%20would%20like%20to%20book%20a%20consultation."
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                            className="mt-6 inline-flex items-center gap-2 bg-[#25D366] text-white px-8 py-4 rounded-full font-medium shadow-lg hover:shadow-xl transition-shadow"
                        >
                            <MessageCircle className="w-5 h-5" />
                            Chat on WhatsApp
                        </motion.a>
                    </motion.div>
                </div>
            </section>
        </>
    );
}
