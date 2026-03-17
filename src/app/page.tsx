"use client";

import { motion } from "framer-motion";
import {
  Stethoscope,
  ShieldCheck,
  ClipboardList,
  Cpu,
  Sparkles,
  Heart,
  Zap,
  Droplets,
  Clock,
  Scissors,
  Dumbbell,
  Eye,
  Flower2,
} from "lucide-react";
import Hero from "@/components/Hero";
import TreatmentCard, { TreatmentGrid } from "@/components/TreatmentCard";
import Testimonials from "@/components/Testimonials";
import CTASection from "@/components/CTASection";
import {
  fadeUpVariants,
  staggerContainer,
  slideInLeftVariants,
  slideInRightVariants,
} from "@/lib/utils";

const treatments = [
  {
    title: "Laser Treatments",
    description:
      "Advanced laser solutions for pigmentation, tattoo removal, skin resurfacing, and rejuvenation using FDA-approved technology.",
    image:
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=800&auto=format&fit=crop",
    icon: Zap,
    href: "/treatments/laser-treatment",
  },
  {
    title: "Acne & Skin Therapy",
    description:
      "Comprehensive acne treatment plans including chemical peels, LED therapy, and medical-grade skincare for clear, healthy skin.",
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=800&auto=format&fit=crop",
    icon: Droplets,
    href: "/treatments/skin-treatment",
  },
  {
    title: "Anti-Aging Solutions",
    description:
      "Turn back the clock with Botox, dermal fillers, micro-needling, and collagen induction therapy for youthful radiance.",
    image:
      "https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=800&auto=format&fit=crop",
    icon: Clock,
    href: "/treatments/anti-aging",
  },
  {
    title: "Hair Restoration",
    description:
      "PRP therapy, mesotherapy, and advanced hair treatments to combat hair loss and promote healthy, strong regrowth.",
    image:
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=800&auto=format&fit=crop",
    icon: Scissors,
    href: "/treatments/hair-treatment",
  },
  {
    title: "Body Sculpting",
    description:
      "Non-invasive body contouring and skin tightening treatments for a sculpted, confident appearance.",
    image:
      "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?q=80&w=800&auto=format&fit=crop",
    icon: Dumbbell,
    href: "/treatments/body-sculpting",
  },
  {
    title: "Under Eye Treatments",
    description:
      "Targeted solutions for dark circles, puffiness, and fine lines around the delicate eye area for a refreshed look.",
    image:
      "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=800&auto=format&fit=crop",
    icon: Eye,
    href: "/treatments/under-eye-treatment",
  },
  {
    title: "Rejuvenation / Medi Facial",
    description:
      "Medical-grade facials combining dermal infusion, exfoliation, and LED therapy for instant glow and deep skin nourishment.",
    image:
      "https://images.unsplash.com/photo-1487412912498-0447578fcca8?q=80&w=800&auto=format&fit=crop",
    icon: Flower2,
    href: "/treatments/rejuvenation-medi-facial",
  },
];

const features = [
  {
    icon: Stethoscope,
    title: "Expert Dermatologist",
    description: "Internationally trained doctor with years of clinical experience",
  },
  {
    icon: ShieldCheck,
    title: "FDA Approved Technology",
    description: "Only certified, clinically proven equipment and products",
  },
  {
    icon: ClipboardList,
    title: "Personalized Plans",
    description: "Custom treatment plans tailored to your unique skin profile",
  },
  {
    icon: Cpu,
    title: "Advanced Equipment",
    description: "State-of-the-art laser and diagnostic technology",
  },
  {
    icon: Sparkles,
    title: "Hygiene & Safety",
    description: "Hospital-grade sterilization and safety protocols",
  },
  {
    icon: Heart,
    title: "Trusted by Vadodara",
    description: "Thousands of happy patients across Gujarat",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <Hero />

      {/* Brand Positioning */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center"
          >
            <motion.div variants={slideInLeftVariants}>
              <span className="text-xs tracking-[0.25em] text-gold uppercase font-inter font-medium">
                About MystiQ
              </span>
              <h2 className="mt-4 text-3xl md:text-4xl lg:text-5xl font-playfair text-charcoal font-bold leading-tight">
                Where Science Meets{" "}
                <span className="text-gradient">Aesthetic Excellence</span>
              </h2>
            </motion.div>
            <motion.div variants={slideInRightVariants}>
              <p className="text-lg text-charcoal-light/70 leading-relaxed font-inter">
                MystiQ Skin Clinic combines advanced dermatological science with
                personalized aesthetic care to deliver visible, lasting results.
                Every treatment is designed around your unique skin profile,
                ensuring a journey that&apos;s as individual as you are.
              </p>
              <div className="mt-8 flex gap-8">
                <div>
                  <span className="text-3xl font-playfair font-bold text-plum">5000+</span>
                  <p className="text-sm text-charcoal-light/60 font-inter mt-1">Happy Patients</p>
                </div>
                <div>
                  <span className="text-3xl font-playfair font-bold text-plum">15+</span>
                  <p className="text-sm text-charcoal-light/60 font-inter mt-1">Treatments</p>
                </div>
                <div>
                  <span className="text-3xl font-playfair font-bold text-plum">98%</span>
                  <p className="text-sm text-charcoal-light/60 font-inter mt-1">Satisfaction</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Core Treatments */}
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
              Our Expertise
            </span>
            <h2 className="mt-4 text-3xl md:text-4xl font-playfair text-charcoal font-bold">
              Core Treatments
            </h2>
            <p className="mt-3 text-charcoal-light/60 font-inter max-w-xl mx-auto">
              Comprehensive dermatological and aesthetic services designed for visible, lasting results.
            </p>
          </motion.div>

          <TreatmentGrid>
            {treatments.map((treatment) => (
              <TreatmentCard key={treatment.title} {...treatment} />
            ))}
          </TreatmentGrid>
        </div>
      </section>

      {/* Why Choose MystiQ */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <motion.div
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="text-center mb-12"
          >
            <span className="text-xs tracking-[0.25em] text-gold uppercase font-inter font-medium">
              Why Us
            </span>
            <h2 className="mt-4 text-3xl md:text-4xl font-playfair text-charcoal font-bold">
              Why Choose MystiQ
            </h2>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {features.map((feature) => (
              <motion.div
                key={feature.title}
                variants={fadeUpVariants}
                className="group p-6 rounded-2xl bg-white border border-plum/5 hover:border-plum/15 
                           hover:shadow-lg transition-all duration-400 card-hover"
              >
                <div className="w-12 h-12 rounded-xl bg-plum/8 flex items-center justify-center 
                                group-hover:bg-plum group-hover:text-white transition-all duration-300">
                  <feature.icon className="w-5 h-5 text-plum group-hover:text-white transition-colors" />
                </div>
                <h3 className="mt-4 text-lg font-playfair font-semibold text-charcoal">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm text-charcoal-light/65 font-inter leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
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
              Testimonials
            </span>
            <h2 className="mt-4 text-3xl md:text-4xl font-playfair text-charcoal font-bold">
              What Our Patients Say
            </h2>
          </motion.div>
          <Testimonials />
        </div>
      </section>

      {/* CTA */}
      <CTASection />
    </>
  );
}
