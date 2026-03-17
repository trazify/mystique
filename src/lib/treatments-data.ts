import {
    Zap,
    Droplets,
    Clock,
    Scissors,
    Dumbbell,
    Eye,
    Flower2,
    Syringe,
    type LucideIcon,
} from "lucide-react";

export interface SubTreatment {
    name: string;
    description: string;
}

export interface TreatmentDetail {
    slug: string;
    title: string;
    tagline: string;
    heroImage: string;
    icon: LucideIcon;
    overview: string;
    detailedDescription: string;
    subTreatments: SubTreatment[];
    benefits: string[];
    process: string[];
    duration: string;
    sessions: string;
    idealFor: string[];
    galleryImages: string[];
}

export const treatmentDetails: TreatmentDetail[] = [
    {
        slug: "laser-treatment",
        title: "Laser Treatment",
        tagline: "Precision Technology for Flawless Skin",
        heroImage:
            "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=1200&auto=format&fit=crop",
        icon: Zap,
        overview:
            "Laser technology is effectively used for a range of skin and hair concerns. Our FDA-approved laser systems deliver targeted energy to treat pigmentation, remove unwanted hair, clear acne scars, and rejuvenate skin — all with precision and minimal downtime.",
        detailedDescription:
            "At MystiQ Skin Clinic, we use advanced laser systems that are safe for Indian skin tones. Our treatments are customized based on your skin type, concern severity, and desired outcome. Whether it's stubborn pigmentation, tattoo removal, or full-body hair reduction, our expert dermatologist ensures you get visible results from the very first session.",
        subTreatments: [
            {
                name: "Laser Hair Reduction (M/F)",
                description:
                    "Permanent hair reduction for face and body using diode laser technology. Safe, effective, and virtually painless.",
            },
            {
                name: "Laser Beard Shaping",
                description:
                    "Precision laser sculpting for a clean, defined beard line without the hassle of daily trimming.",
            },
            {
                name: "Laser Tattoo Removal",
                description:
                    "Q-switched Nd:YAG laser breaks down tattoo ink particles for gradual, safe tattoo fading and removal.",
            },
            {
                name: "Laser for Pigmented Lesions",
                description:
                    "Targets melanin deposits to treat dark spots, melasma, sun damage, and uneven skin tone.",
            },
            {
                name: "Laser for Acne & Scars",
                description:
                    "Fractional laser resurfacing stimulates collagen to smooth acne scars and improve skin texture.",
            },
            {
                name: "Laser Skin Tightening RF",
                description:
                    "Radiofrequency energy combined with laser tightens sagging skin and stimulates collagen remodeling.",
            },
            {
                name: "Intense Pulse Light (IPL)",
                description:
                    "Broad-spectrum light therapy treats rosacea, broken capillaries, sun spots, and overall skin rejuvenation.",
            },
        ],
        benefits: [
            "FDA-approved, clinically proven technology",
            "Safe for Indian skin tones (Fitzpatrick III–V)",
            "Minimal downtime — return to routine same day",
            "Targets deep pigmentation and dark spots",
            "Permanent hair reduction possible",
            "Visible results from the first session",
        ],
        process: [
            "Comprehensive skin analysis and patch test",
            "Custom treatment plan based on your skin type",
            "Protective eye shields and skin preparation",
            "Precise laser application by our expert dermatologist",
            "Cooling therapy and post-treatment care",
            "Follow-up assessment and next session planning",
        ],
        duration: "30–60 minutes per session",
        sessions: "3–6 sessions (varies by treatment)",
        idealFor: [
            "Unwanted facial and body hair",
            "Pigmentation and dark spots",
            "Acne scars and skin texture",
            "Tattoo removal",
            "Skin tightening and rejuvenation",
        ],
        galleryImages: [
            "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=600&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=600&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1519494026892-5abc44c1ecbd?q=80&w=600&auto=format&fit=crop",
        ],
    },
    {
        slug: "skin-treatment",
        title: "Acne & Skin Therapy",
        tagline: "Clear Skin, Lasting Confidence",
        heroImage:
            "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=1200&auto=format&fit=crop",
        icon: Droplets,
        overview:
            "Whether it's persistent breakouts, hormonal acne, or post-acne scarring, our multi-modal approach combines advanced treatments with personalized skincare to give you clear, healthy skin that lasts.",
        detailedDescription:
            "Acne is more than a surface problem — it involves hormones, diet, genetics, and skincare habits. At MystiQ, we don't just treat the symptoms; we address the root cause. Our dermatologist creates a comprehensive plan combining in-clinic treatments with medical-grade skincare products tailored to your unique skin profile.",
        subTreatments: [
            {
                name: "Chemical Peels",
                description:
                    "Medical-grade peels (glycolic, salicylic, lactic) exfoliate dead skin, unclog pores, and reveal brighter, smoother skin.",
            },
            {
                name: "LED Light Therapy",
                description:
                    "Blue and red light wavelengths kill acne-causing bacteria and reduce inflammation for clearer skin.",
            },
            {
                name: "Microdermabrasion",
                description:
                    "Controlled exfoliation removes the outermost layer of dead skin, improving texture and reducing fine lines.",
            },
            {
                name: "Acne Scar Treatment",
                description:
                    "Combination of micro-needling, fractional laser, and PRP to reduce acne scars and restore smooth skin.",
            },
            {
                name: "Medical Facials",
                description:
                    "Clinical-grade facials with active ingredients targeted at specific skin concerns like acne, dullness, or aging.",
            },
            {
                name: "Comedone Extraction",
                description:
                    "Safe, sterile removal of blackheads and whiteheads under magnification to prevent scarring.",
            },
        ],
        benefits: [
            "Clears active acne and prevents recurrence",
            "Reduces post-inflammatory hyperpigmentation",
            "Shrinks enlarged pores visibly",
            "Improves overall skin texture and tone",
            "Personalized medical-grade skincare regime",
            "Long-term skin health management",
        ],
        process: [
            "Detailed skin and acne type analysis",
            "Customized multi-modal treatment plan",
            "Chemical peel, LED, or micro-needling session",
            "Extraction if needed under sterile conditions",
            "Medical-grade product recommendations",
            "Monthly follow-ups and plan adjustment",
        ],
        duration: "45–75 minutes per session",
        sessions: "4–8 sessions recommended",
        idealFor: [
            "Active acne and breakouts",
            "Post-acne scarring and marks",
            "Dull, uneven skin tone",
            "Enlarged pores",
            "Hormonal skin issues",
        ],
        galleryImages: [
            "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=600&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=600&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?q=80&w=600&auto=format&fit=crop",
        ],
    },
    {
        slug: "anti-aging",
        title: "Anti-Aging Solutions",
        tagline: "Turn Back the Clock, Naturally",
        heroImage:
            "https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=1200&auto=format&fit=crop",
        icon: Clock,
        overview:
            "Our anti-aging treatments are designed to restore youthful volume, smooth fine lines, and stimulate natural collagen production. Using premium products and techniques, we help you achieve a refreshed, natural look — never overdone.",
        detailedDescription:
            "Aging is natural, but looking tired doesn't have to be. At MystiQ, we specialize in subtle, natural-looking anti-aging treatments. Our dermatologist uses precise injection techniques, advanced energy devices, and collagen-stimulating therapies to restore what time takes away — without the frozen look.",
        subTreatments: [
            {
                name: "Botox / Botulinum Toxin",
                description:
                    "Precise micro-injections relax facial muscles to smooth forehead lines, crow's feet, and frown lines.",
            },
            {
                name: "Dermal Fillers",
                description:
                    "Hyaluronic acid fillers restore volume to cheeks, lips, nasolabial folds, and under-eye hollows.",
            },
            {
                name: "Micro-Needling (Dermaroller)",
                description:
                    "Controlled micro-injuries stimulate collagen production for firmer, smoother, younger-looking skin.",
            },
            {
                name: "Collagen Induction Therapy",
                description:
                    "Advanced micro-needling with growth factors and PRP for enhanced collagen remodeling.",
            },
            {
                name: "Thread Lift",
                description:
                    "Absorbable PDO threads lift and tighten sagging skin without surgery for a natural V-shape contour.",
            },
            {
                name: "Skin Boosters",
                description:
                    "Hyaluronic acid micro-injections deep into the skin for intense hydration and a natural glow.",
            },
        ],
        benefits: [
            "Reduces fine lines and deep wrinkles visibly",
            "Restores facial volume naturally",
            "Stimulates your own collagen production",
            "Results look natural, not frozen or overdone",
            "No surgery, minimal to no downtime",
            "Long-lasting results (6–18 months)",
        ],
        process: [
            "Facial mapping and aging pattern assessment",
            "Discussion of desired outcomes and expectations",
            "Topical numbing cream for comfort",
            "Precise injection or micro-needling treatment",
            "Immediate aftercare and cold compress",
            "Follow-up assessment at 2 weeks",
        ],
        duration: "30–45 minutes per session",
        sessions: "1–3 sessions (varies by treatment)",
        idealFor: [
            "Fine lines and wrinkles",
            "Loss of facial volume",
            "Sagging skin and jowls",
            "Lip enhancement",
            "Under-eye hollows",
        ],
        galleryImages: [
            "https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=600&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=600&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?q=80&w=600&auto=format&fit=crop",
        ],
    },
    {
        slug: "hair-treatment",
        title: "Hair Restoration",
        tagline: "Reclaim Your Confidence, Strand by Strand",
        heroImage:
            "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=1200&auto=format&fit=crop",
        icon: Scissors,
        overview:
            "Hair loss can deeply impact confidence. Our evidence-based hair restoration treatments stimulate natural hair growth, strengthen follicles, and improve hair density — using your body's own healing power.",
        detailedDescription:
            "Hair loss or alopecia is a common problem for men and women alike. It may cause thinning of hair or permanent hair loss from the scalp leading to baldness. At MystiQ, we provide comprehensive hair restoration solutions from PRP therapy to hair transplant consultations, utilizing the most advanced techniques combined with the latest thinking on aesthetic density.",
        subTreatments: [
            {
                name: "PRP Hair Therapy",
                description:
                    "Platelet-Rich Plasma from your own blood is injected into the scalp to stimulate dormant follicles and promote growth.",
            },
            {
                name: "Mesotherapy for Hair",
                description:
                    "Micro-injections of vitamins, minerals, and growth factors directly into the scalp nourish hair follicles.",
            },
            {
                name: "Hair Transplant Consultation",
                description:
                    "Expert assessment for FUE/FUT hair transplant candidacy with detailed planning and technique recommendation.",
            },
            {
                name: "Low-Level Laser Therapy (LLLT)",
                description:
                    "Cold laser cap therapy stimulates cellular activity in follicles to slow hair loss and promote regrowth.",
            },
            {
                name: "Scalp Micro-Pigmentation",
                description:
                    "Cosmetic tattooing technique that creates the appearance of hair density for thinning areas.",
            },
            {
                name: "Medical Hair Loss Management",
                description:
                    "Prescription medications, supplements, and topical treatments for comprehensive hair loss management.",
            },
        ],
        benefits: [
            "Stimulates dormant hair follicles naturally",
            "Increases hair density and thickness",
            "100% natural — uses your own blood (PRP)",
            "Suitable for both men and women",
            "Non-surgical, minimally invasive procedures",
            "Visible improvement within 3–4 months",
        ],
        process: [
            "Scalp and hair loss pattern analysis (trichoscopy)",
            "Blood draw and PRP/growth factor preparation",
            "Topical numbing of the treatment area",
            "Scalp micro-injections with PRP/mesotherapy",
            "Post-session scalp care instructions",
            "Monthly monitoring and subsequent sessions",
        ],
        duration: "60–90 minutes per session",
        sessions: "6–8 sessions recommended",
        idealFor: [
            "Male and female pattern baldness",
            "Thinning hair and receding hairline",
            "Post-pregnancy hair loss",
            "Stress-related hair fall",
            "Alopecia areata",
        ],
        galleryImages: [
            "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=600&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1585747860019-f4376c897e91?q=80&w=600&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=600&auto=format&fit=crop",
        ],
    },
    {
        slug: "body-sculpting",
        title: "Body Sculpting",
        tagline: "Sculpt Your Silhouette Without Surgery",
        heroImage:
            "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?q=80&w=1200&auto=format&fit=crop",
        icon: Dumbbell,
        overview:
            "Achieve your desired body shape without surgery. Our non-invasive body sculpting treatments target stubborn fat, tighten loose skin, and contour problem areas using advanced radiofrequency and cavitation technology.",
        detailedDescription:
            "Despite diet and exercise, some areas of the body hold onto stubborn fat. MystiQ's body sculpting treatments use clinically proven technology to reduce localized fat deposits, tighten skin, and improve body contour — all without incisions, anesthesia, or recovery time. Results are natural-looking and long-lasting when maintained with a healthy lifestyle.",
        subTreatments: [
            {
                name: "Radiofrequency Body Contouring",
                description:
                    "RF energy heats deep tissue layers to break down fat cells and stimulate collagen for tighter skin.",
            },
            {
                name: "Ultrasonic Cavitation",
                description:
                    "Low-frequency ultrasound waves disrupt fat cell membranes, releasing stored fat for natural elimination.",
            },
            {
                name: "Cryolipolysis (Fat Freezing)",
                description:
                    "Controlled cooling crystallizes fat cells, which are then naturally eliminated by the body over weeks.",
            },
            {
                name: "Skin Tightening",
                description:
                    "Combination of RF and infrared energy tightens loose skin on arms, abdomen, thighs, and neck.",
            },
            {
                name: "Lymphatic Drainage Massage",
                description:
                    "Post-treatment massage promotes lymphatic flow, reduces fluid retention, and enhances sculpting results.",
            },
        ],
        benefits: [
            "Targets stubborn fat pockets non-invasively",
            "Tightens and firms loose, sagging skin",
            "No surgery, no scars, no downtime",
            "Comfortable, painless procedures",
            "Visible results within 2–4 weeks",
            "Natural-looking body contouring",
        ],
        process: [
            "Body composition and measurements assessment",
            "Target area marking and photography",
            "RF / cavitation / cryo treatment application",
            "Lymphatic drainage massage post-session",
            "Hydration and aftercare instructions",
            "Diet and lifestyle recommendations for maintenance",
        ],
        duration: "45–60 minutes per session",
        sessions: "6–10 sessions recommended",
        idealFor: [
            "Stubborn belly fat",
            "Love handles and flanks",
            "Thigh and arm fat reduction",
            "Post-pregnancy body contouring",
            "Loose skin after weight loss",
        ],
        galleryImages: [
            "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?q=80&w=600&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=600&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=600&auto=format&fit=crop",
        ],
    },
    {
        slug: "under-eye-treatment",
        title: "Under Eye Treatment",
        tagline: "Brighten, Refresh, Rejuvenate",
        heroImage:
            "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=1200&auto=format&fit=crop",
        icon: Eye,
        overview:
            "The under-eye area is one of the most delicate zones on the face. Our specialized treatments address dark circles, hollowness, puffiness, and fine lines using gentle yet effective techniques for a refreshed, youthful appearance.",
        detailedDescription:
            "Dark circles and under-eye concerns are among the most common complaints we see. They can be caused by genetics, lack of sleep, aging, allergies, or lifestyle factors. At MystiQ, we offer targeted solutions ranging from non-invasive topical treatments to advanced filler injections, all designed specifically for the delicate periorbital area.",
        subTreatments: [
            {
                name: "Under-Eye Filler",
                description:
                    "Hyaluronic acid filler precisely injected to fill hollows, reduce dark shadows, and restore a rested appearance.",
            },
            {
                name: "Under-Eye PRP",
                description:
                    "Platelet-rich plasma therapy stimulates collagen and improves skin quality around the eyes.",
            },
            {
                name: "Chemical Peel for Dark Circles",
                description:
                    "Gentle peels with targeted ingredients to lighten pigmentation and brighten the under-eye area.",
            },
            {
                name: "Micro-Needling Eye Treatment",
                description:
                    "Fine needles stimulate collagen production to reduce fine lines and improve skin texture around the eyes.",
            },
            {
                name: "LED Eye Therapy",
                description:
                    "Specific light wavelengths reduce puffiness, improve circulation, and diminish dark circles.",
            },
        ],
        benefits: [
            "Reduces dark circles and discoloration",
            "Fills under-eye hollows for a rested look",
            "Smooths fine lines and crow's feet",
            "Reduces puffiness and eye bags",
            "Gentle and safe for the delicate eye area",
            "Immediate visible improvement",
        ],
        process: [
            "Under-eye area assessment and skin analysis",
            "Identification of root cause (pigmentation, volume, skin quality)",
            "Topical numbing for comfort",
            "Targeted treatment (filler/PRP/peel/needling)",
            "Cooling and soothing application",
            "Post-care eye cream and sunscreen recommendation",
        ],
        duration: "30–45 minutes per session",
        sessions: "2–4 sessions recommended",
        idealFor: [
            "Dark circles (genetic or lifestyle)",
            "Under-eye hollows and tear troughs",
            "Fine lines around the eyes",
            "Puffiness and eye bags",
            "Tired, aged appearance",
        ],
        galleryImages: [
            "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=600&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=600&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop",
        ],
    },
    {
        slug: "rejuvenation-medi-facial",
        title: "Rejuvenation / Medi Facial",
        tagline: "Instant Glow, Deep Nourishment",
        heroImage:
            "https://images.unsplash.com/photo-1487412912498-0447578fcca8?q=80&w=1200&auto=format&fit=crop",
        icon: Flower2,
        overview:
            "Our Rejuvenation and Medi Facial treatments go far beyond a regular spa facial. Using medical-grade products, dermal infusion technology, and LED light therapy, we deliver instant radiance and long-lasting skin nourishment.",
        detailedDescription:
            "A MystiQ Medi Facial is not your average spa treatment. Our medical-grade facials are performed by trained professionals using clinical-strength active ingredients, advanced exfoliation techniques, and technology like LED and dermal infusion. Perfect as a regular skin maintenance ritual or as a pre-event glow booster — results are immediate and cumulative.",
        subTreatments: [
            {
                name: "HydraFacial",
                description:
                    "Multi-step treatment that cleanses, exfoliates, extracts, and hydrates skin with patented vortex technology.",
            },
            {
                name: "Dermal Infusion Facial",
                description:
                    "Simultaneously exfoliates and infuses customized serums deep into the skin for targeted results.",
            },
            {
                name: "Oxygen Facial",
                description:
                    "High-pressure oxygen spray infuses hyaluronic acid and vitamins for instant plumping and radiance.",
            },
            {
                name: "LED Phototherapy Facial",
                description:
                    "Specific light wavelengths target acne bacteria, boost collagen, and reduce inflammation simultaneously.",
            },
            {
                name: "Collagen Boosting Facial",
                description:
                    "Medical-grade peptides and growth factors stimulate collagen synthesis for firmer, younger-looking skin.",
            },
            {
                name: "Brightening Vitamin C Facial",
                description:
                    "High-concentration Vitamin C serum with antioxidants for instant brightening and pigmentation reduction.",
            },
        ],
        benefits: [
            "Instant glow and radiance after one session",
            "Deep hydration and skin nourishment",
            "Improves skin tone and texture visibly",
            "Medical-grade products for lasting results",
            "Perfect pre-event skin preparation",
            "No downtime — walk in, glow out",
        ],
        process: [
            "Skin analysis and concern mapping",
            "Deep cleansing and gentle exfoliation",
            "Customized serum or dermal infusion",
            "LED light therapy or oxygen treatment",
            "Hydrating mask application",
            "SPF protection and aftercare guidance",
        ],
        duration: "45–60 minutes per session",
        sessions: "Monthly maintenance recommended",
        idealFor: [
            "Dull, tired-looking skin",
            "Pre-event or pre-wedding glow",
            "Dehydrated skin",
            "Uneven skin tone",
            "Regular skin maintenance",
        ],
        galleryImages: [
            "https://images.unsplash.com/photo-1487412912498-0447578fcca8?q=80&w=600&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=600&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?q=80&w=600&auto=format&fit=crop",
        ],
    },
    {
        slug: "permanent-makeup",
        title: "Permanent Makeup",
        tagline: "Wake Up Beautiful, Every Day",
        heroImage:
            "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1200&auto=format&fit=crop",
        icon: Syringe,
        overview:
            "Permanent makeup — also known as micropigmentation — offers long-lasting color enhancement for eyebrows, lips, and eyeliner. Wake up every day with perfectly defined features without the daily makeup routine.",
        detailedDescription:
            "Our permanent makeup services use advanced micropigmentation techniques with medical-grade pigments. Whether you want fuller eyebrows, defined lip color, or subtle eyeliner, our skilled professionals create natural-looking results that enhance your features and save you time every morning. All procedures are performed under strict hygiene protocols with topical anesthesia for comfort.",
        subTreatments: [
            {
                name: "Microblading Eyebrows",
                description:
                    "Hair-stroke technique creates natural-looking, fuller eyebrows with semi-permanent pigment.",
            },
            {
                name: "Ombré / Powder Brows",
                description:
                    "Soft, powdered finish that mimics the look of filled-in brows for a more defined appearance.",
            },
            {
                name: "Lip Blush / Tint",
                description:
                    "Semi-permanent lip coloring that enhances natural lip color, shape, and symmetry.",
            },
            {
                name: "Permanent Eyeliner",
                description:
                    "Subtle to dramatic eyeliner tattooing that defines the eyes without daily application.",
            },
            {
                name: "Scalp Micropigmentation",
                description:
                    "Creates the illusion of a fuller hairline or denser hair for those with thinning hair.",
            },
        ],
        benefits: [
            "Wake up with perfect makeup every day",
            "Saves time on daily makeup routine",
            "Waterproof and smudge-proof results",
            "Natural-looking enhancement",
            "Long-lasting (12–24 months)",
            "Boosts confidence and convenience",
        ],
        process: [
            "Consultation and feature assessment",
            "Color selection and shape mapping",
            "Topical numbing application (20 minutes)",
            "Micropigmentation procedure",
            "Aftercare instructions and healing timeline",
            "Touch-up session at 4–6 weeks",
        ],
        duration: "90–120 minutes (initial session)",
        sessions: "1 session + 1 touch-up",
        idealFor: [
            "Sparse or thin eyebrows",
            "Uneven lip color or shape",
            "Desire for effortless daily look",
            "Active lifestyle (gym, swimming)",
            "Alopecia or eyebrow hair loss",
        ],
        galleryImages: [
            "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=600&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1588006173527-b73b4568b4ad?q=80&w=600&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?q=80&w=600&auto=format&fit=crop",
        ],
    },
];

export function getTreatmentBySlug(
    slug: string
): TreatmentDetail | undefined {
    return treatmentDetails.find((t) => t.slug === slug);
}
