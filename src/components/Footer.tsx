"use client";

import Link from "next/link";
import { Phone, Mail, MapPin, Clock, Instagram, Facebook } from "lucide-react";

const quickLinks = [
    { href: "/about", label: "About Us" },
    { href: "/treatments", label: "Treatments" },
    { href: "/offers", label: "Offers" },
    { href: "/contact", label: "Contact" },
];

const treatments = [
    "Laser Treatments",
    "Acne & Skin Therapy",
    "Anti-Aging Solutions",
    "Hair Restoration",
    "Body Sculpting",
    "Under Eye Treatments",
];

export default function Footer() {
    return (
        <footer className="bg-charcoal text-white/80">
            <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
                    {/* Brand */}
                    <div>
                        <Link href="/" className="inline-block">
                            <h3 className="text-2xl font-playfair font-bold text-white tracking-wide">
                                MystiQ
                            </h3>
                            <p className="text-[9px] tracking-[0.3em] text-gold uppercase -mt-0.5">
                                Skin Clinic
                            </p>
                        </Link>
                        <p className="mt-4 text-sm leading-relaxed text-white/55 font-inter">
                            Advanced dermatological science meets personalized aesthetic care.
                            Your journey to radiant, healthy skin starts here.
                        </p>
                        <div className="mt-5 flex gap-3">
                            <a
                                href="#"
                                aria-label="Instagram"
                                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-plum transition-colors duration-300"
                            >
                                <Instagram className="w-4 h-4" />
                            </a>
                            <a
                                href="#"
                                aria-label="Facebook"
                                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-plum transition-colors duration-300"
                            >
                                <Facebook className="w-4 h-4" />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-white font-playfair font-semibold text-lg mb-5">
                            Quick Links
                        </h4>
                        <ul className="space-y-3">
                            {quickLinks.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-white/55 hover:text-gold transition-colors duration-300 font-inter"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Treatments */}
                    <div>
                        <h4 className="text-white font-playfair font-semibold text-lg mb-5">
                            Treatments
                        </h4>
                        <ul className="space-y-3">
                            {treatments.map((treatment) => (
                                <li key={treatment}>
                                    <Link
                                        href="/treatments"
                                        className="text-sm text-white/55 hover:text-gold transition-colors duration-300 font-inter"
                                    >
                                        {treatment}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-white font-playfair font-semibold text-lg mb-5">
                            Get In Touch
                        </h4>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <MapPin className="w-4 h-4 mt-0.5 text-gold shrink-0" />
                                <span className="text-sm font-inter text-white/55">
                                    Vadodara, Gujarat, India
                                </span>
                            </li>
                            <li>
                                <a
                                    href="tel:02653530375"
                                    className="flex items-center gap-3 text-white/55 hover:text-gold transition-colors"
                                >
                                    <Phone className="w-4 h-4 text-gold shrink-0" />
                                    <span className="text-sm font-inter">0265 353 0375</span>
                                </a>
                            </li>
                            <li>
                                <a
                                    href="mailto:mystiq.brd@gmail.com"
                                    className="flex items-center gap-3 text-white/55 hover:text-gold transition-colors"
                                >
                                    <Mail className="w-4 h-4 text-gold shrink-0" />
                                    <span className="text-sm font-inter">mystiq.brd@gmail.com</span>
                                </a>
                            </li>
                            <li className="flex items-start gap-3">
                                <Clock className="w-4 h-4 mt-0.5 text-gold shrink-0" />
                                <span className="text-sm font-inter text-white/55">
                                    Mon – Sun: 10:00 AM – 7:00 PM
                                </span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-white/10">
                <div className="max-w-7xl mx-auto px-6 lg:px-8 py-5 flex flex-col md:flex-row items-center justify-between gap-3">
                    <p className="text-xs text-white/35 font-inter">
                        © {new Date().getFullYear()} MystiQ Skin Clinic. All rights reserved.
                    </p>
                    <p className="text-xs text-white/35 font-inter">
                        Laser & Aesthetic Center — Vadodara, Gujarat
                    </p>
                </div>
            </div>
        </footer>
    );
}
