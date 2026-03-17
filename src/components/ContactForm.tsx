"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle, AlertCircle } from "lucide-react";

export default function ContactForm() {
    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        email: "",
        message: "",
    });
    const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
    const [focusedField, setFocusedField] = useState<string | null>(null);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Simulate form submission
        setStatus("success");
        setTimeout(() => {
            setStatus("idle");
            setFormData({ name: "", phone: "", email: "", message: "" });
        }, 3000);
    };

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const inputClasses = (field: string) =>
        `w-full px-5 py-4 rounded-2xl bg-white border-2 transition-all duration-300 font-inter text-sm outline-none
     ${focusedField === field
            ? "border-plum/40 shadow-[0_0_0_4px_rgba(108,46,142,0.06)]"
            : "border-ivory-dark hover:border-plum/20"
        }`;

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                    <label htmlFor="name" className="block text-xs font-medium text-charcoal-light mb-2 pl-1 tracking-wide uppercase">
                        Full Name *
                    </label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        onFocus={() => setFocusedField("name")}
                        onBlur={() => setFocusedField(null)}
                        required
                        placeholder="Your name"
                        className={inputClasses("name")}
                    />
                </div>
                <div>
                    <label htmlFor="phone" className="block text-xs font-medium text-charcoal-light mb-2 pl-1 tracking-wide uppercase">
                        Phone *
                    </label>
                    <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        onFocus={() => setFocusedField("phone")}
                        onBlur={() => setFocusedField(null)}
                        required
                        placeholder="+91 XXXXX XXXXX"
                        className={inputClasses("phone")}
                    />
                </div>
            </div>

            <div>
                <label htmlFor="email" className="block text-xs font-medium text-charcoal-light mb-2 pl-1 tracking-wide uppercase">
                    Email
                </label>
                <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    onFocus={() => setFocusedField("email")}
                    onBlur={() => setFocusedField(null)}
                    placeholder="your@email.com"
                    className={inputClasses("email")}
                />
            </div>

            <div>
                <label htmlFor="message" className="block text-xs font-medium text-charcoal-light mb-2 pl-1 tracking-wide uppercase">
                    Message
                </label>
                <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    onFocus={() => setFocusedField("message")}
                    onBlur={() => setFocusedField(null)}
                    rows={4}
                    placeholder="Tell us about your skin concern..."
                    className={`${inputClasses("message")} resize-none`}
                />
            </div>

            <AnimatePresence mode="wait">
                {status === "success" ? (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center gap-3 p-4 rounded-2xl bg-green-50 border border-green-200 text-green-700"
                    >
                        <CheckCircle className="w-5 h-5 shrink-0" />
                        <span className="text-sm font-inter">Thank you! We&apos;ll contact you shortly to confirm your appointment.</span>
                    </motion.div>
                ) : status === "error" ? (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center gap-3 p-4 rounded-2xl bg-red-50 border border-red-200 text-red-700"
                    >
                        <AlertCircle className="w-5 h-5 shrink-0" />
                        <span className="text-sm font-inter">Something went wrong. Please try again or call us directly.</span>
                    </motion.div>
                ) : null}
            </AnimatePresence>

            <motion.button
                type="submit"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                className="btn-primary w-full flex items-center justify-center gap-2 text-base py-4"
            >
                <span>Send Message</span>
                <Send className="w-4 h-4" />
            </motion.button>
        </form>
    );
}
