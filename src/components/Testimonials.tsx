"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { fadeUpVariants } from "@/lib/utils";

const testimonials = [
    {
        name: "Priya Sharma",
        location: "Alkapuri, Vadodara",
        rating: 5,
        text: "MystiQ completely transformed my skin. After years of struggling with acne scars, the laser treatments gave me clear, radiant skin. The team is so professional and caring.",
    },
    {
        name: "Anjali Patel",
        location: "Gotri, Vadodara",
        rating: 5,
        text: "I had my anti-aging treatment done here and the results are incredible. My skin feels 10 years younger. The doctor is highly knowledgeable and explains everything in detail.",
    },
    {
        name: "Rahul Desai",
        location: "Fatehgunj, Vadodara",
        rating: 5,
        text: "Best dermatology clinic in Vadodara. I came for hair restoration and the results exceeded my expectations. State-of-the-art equipment and a very hygienic environment.",
    },
    {
        name: "Meera Joshi",
        location: "Manjalpur, Vadodara",
        rating: 5,
        text: "The under-eye treatment was magical! Dark circles that I'd had for years have visibly reduced. The consultation was thorough and the treatment plan was customized for me.",
    },
    {
        name: "Kavita Mehta",
        location: "Akota, Vadodara",
        rating: 5,
        text: "I've been visiting MystiQ for six months now. The body sculpting treatments combined with their skin care regime have given me amazing confidence. Highly recommend!",
    },
];

export default function Testimonials() {
    const [current, setCurrent] = useState(0);
    const [direction, setDirection] = useState(0);

    const next = useCallback(() => {
        setDirection(1);
        setCurrent((prev) => (prev + 1) % testimonials.length);
    }, []);

    const prev = useCallback(() => {
        setDirection(-1);
        setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    }, []);

    useEffect(() => {
        const interval = setInterval(next, 5000);
        return () => clearInterval(interval);
    }, [next]);

    const slideVariants = {
        enter: (direction: number) => ({
            x: direction > 0 ? 300 : -300,
            opacity: 0,
        }),
        center: {
            x: 0,
            opacity: 1,
        },
        exit: (direction: number) => ({
            x: direction < 0 ? 300 : -300,
            opacity: 0,
        }),
    };

    return (
        <motion.div
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="relative max-w-3xl mx-auto"
        >
            <div className="relative overflow-hidden">
                <AnimatePresence initial={false} custom={direction} mode="wait">
                    <motion.div
                        key={current}
                        custom={direction}
                        variants={slideVariants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
                        className="glass-dark rounded-3xl p-8 md:p-10 text-center"
                    >
                        <Quote className="w-8 h-8 text-gold/40 mx-auto mb-4" />

                        <p className="text-base md:text-lg text-charcoal/85 leading-relaxed font-inter italic mb-6">
                            &ldquo;{testimonials[current].text}&rdquo;
                        </p>

                        <div className="flex items-center justify-center gap-1 mb-3">
                            {[...Array(testimonials[current].rating)].map((_, i) => (
                                <Star
                                    key={i}
                                    className="w-4 h-4 fill-gold text-gold"
                                />
                            ))}
                        </div>

                        <h4 className="font-playfair font-semibold text-plum text-lg">
                            {testimonials[current].name}
                        </h4>
                        <p className="text-sm text-charcoal-light/60 font-inter mt-0.5">
                            {testimonials[current].location}
                        </p>
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-center gap-4 mt-8">
                <button
                    onClick={prev}
                    className="p-2.5 rounded-full bg-white shadow-sm hover:shadow-md border border-plum/10 text-plum hover:bg-plum hover:text-white transition-all duration-300"
                    aria-label="Previous testimonial"
                >
                    <ChevronLeft className="w-4 h-4" />
                </button>

                <div className="flex gap-2">
                    {testimonials.map((_, i) => (
                        <button
                            key={i}
                            onClick={() => {
                                setDirection(i > current ? 1 : -1);
                                setCurrent(i);
                            }}
                            className={`h-2 rounded-full transition-all duration-300 ${i === current
                                    ? "w-8 bg-plum"
                                    : "w-2 bg-plum/20 hover:bg-plum/40"
                                }`}
                            aria-label={`Go to testimonial ${i + 1}`}
                        />
                    ))}
                </div>

                <button
                    onClick={next}
                    className="p-2.5 rounded-full bg-white shadow-sm hover:shadow-md border border-plum/10 text-plum hover:bg-plum hover:text-white transition-all duration-300"
                    aria-label="Next testimonial"
                >
                    <ChevronRight className="w-4 h-4" />
                </button>
            </div>
        </motion.div>
    );
}
