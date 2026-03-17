"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone } from "lucide-react";

const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/treatments", label: "Treatments" },
    { href: "/offers", label: "Offers" },
    { href: "/contact", label: "Contact" },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        setIsOpen(false);
    }, [pathname]);

    useEffect(() => {
        document.body.style.overflow = isOpen ? "hidden" : "";
        return () => { document.body.style.overflow = ""; };
    }, [isOpen]);

    return (
        <>
            <motion.nav
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled
                        ? "bg-white/80 backdrop-blur-xl shadow-sm border-b border-plum/5"
                        : "bg-transparent"
                    }`}
            >
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <div className="flex items-center justify-between h-20">
                        {/* Logo */}
                        <Link href="/" className="flex items-center gap-1 group">
                            <div className="flex flex-col">
                                <span className="text-2xl font-playfair font-bold text-plum tracking-wide group-hover:text-plum-dark transition-colors">
                                    MystiQ
                                </span>
                                <span className="text-[9px] tracking-[0.3em] text-plum-light/80 uppercase font-inter -mt-1">
                                    Skin Clinic
                                </span>
                            </div>
                        </Link>

                        {/* Desktop Navigation */}
                        <div className="hidden lg:flex items-center gap-1">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className={`relative px-4 py-2 text-sm font-medium transition-colors duration-300 rounded-full
                    ${pathname === link.href
                                            ? "text-plum"
                                            : "text-charcoal-light hover:text-plum"
                                        }`}
                                >
                                    {link.label}
                                    {pathname === link.href && (
                                        <motion.div
                                            layoutId="activeNav"
                                            className="absolute inset-0 bg-plum/5 rounded-full -z-10"
                                            transition={{ type: "spring", stiffness: 380, damping: 30 }}
                                        />
                                    )}
                                </Link>
                            ))}
                        </div>

                        {/* Desktop CTA */}
                        <div className="hidden lg:flex items-center gap-4">
                            <a
                                href="tel:02653530375"
                                className="flex items-center gap-2 text-sm text-charcoal-light hover:text-plum transition-colors"
                            >
                                <Phone className="w-4 h-4" />
                                <span className="font-medium">0265 353 0375</span>
                            </a>
                            <Link
                                href="/contact"
                                className="btn-primary text-sm px-5 py-2.5 inline-flex items-center"
                            >
                                <span>Book Consultation</span>
                            </Link>
                        </div>

                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="lg:hidden p-2 text-charcoal hover:text-plum transition-colors"
                            aria-label="Toggle menu"
                        >
                            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    </div>
                </div>
            </motion.nav>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="fixed inset-0 z-40 lg:hidden"
                    >
                        <div
                            className="absolute inset-0 bg-charcoal/40 backdrop-blur-sm"
                            onClick={() => setIsOpen(false)}
                        />
                        <motion.div
                            initial={{ x: "100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "100%" }}
                            transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
                            className="absolute right-0 top-0 bottom-0 w-[80%] max-w-sm bg-ivory shadow-2xl"
                        >
                            <div className="flex flex-col h-full p-8 pt-24">
                                <div className="flex flex-col gap-2">
                                    {navLinks.map((link, i) => (
                                        <motion.div
                                            key={link.href}
                                            initial={{ opacity: 0, x: 20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: 0.1 + i * 0.06, duration: 0.4 }}
                                        >
                                            <Link
                                                href={link.href}
                                                className={`block px-4 py-3.5 text-lg font-medium rounded-2xl transition-all duration-300 ${pathname === link.href
                                                        ? "text-plum bg-plum/5"
                                                        : "text-charcoal hover:text-plum hover:bg-plum/5"
                                                    }`}
                                            >
                                                {link.label}
                                            </Link>
                                        </motion.div>
                                    ))}
                                </div>

                                <div className="mt-auto space-y-4">
                                    <a
                                        href="tel:02653530375"
                                        className="flex items-center gap-3 text-charcoal-light hover:text-plum transition-colors"
                                    >
                                        <Phone className="w-5 h-5" />
                                        <span className="font-medium">0265 353 0375</span>
                                    </a>
                                    <Link
                                        href="/contact"
                                        className="btn-primary w-full text-center block"
                                    >
                                        <span>Book Consultation</span>
                                    </Link>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
