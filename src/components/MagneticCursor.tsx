"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useSpring, useMotionValue } from "framer-motion";

export default function MagneticCursor() {
    const cursorX = useMotionValue(-100);
    const cursorY = useMotionValue(-100);
    const [isHovering, setIsHovering] = useState(false);
    const [isVisible, setIsVisible] = useState(false);
    const [isTouchDevice, setIsTouchDevice] = useState(true);
    const trailRefs = useRef<{ x: number; y: number }[]>([
        { x: -100, y: -100 },
        { x: -100, y: -100 },
        { x: -100, y: -100 },
        { x: -100, y: -100 },
    ]);
    const trailElements = useRef<(HTMLDivElement | null)[]>([]);
    const rafId = useRef<number>(0);

    const springConfig = { damping: 25, stiffness: 200, mass: 0.5 };
    const ringX = useSpring(cursorX, springConfig);
    const ringY = useSpring(cursorY, springConfig);

    useEffect(() => {
        const isTouch =
            "ontouchstart" in window ||
            navigator.maxTouchPoints > 0 ||
            window.matchMedia("(pointer: coarse)").matches;
        setIsTouchDevice(isTouch);

        if (isTouch) return;

        const moveCursor = (e: MouseEvent) => {
            cursorX.set(e.clientX);
            cursorY.set(e.clientY);
            setIsVisible(true);
        };

        const handleMouseOver = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            if (
                target.closest("a") ||
                target.closest("button") ||
                target.closest("[data-magnetic]") ||
                target.closest("input") ||
                target.closest("textarea")
            ) {
                setIsHovering(true);
            }
        };

        const handleMouseOut = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            if (
                target.closest("a") ||
                target.closest("button") ||
                target.closest("[data-magnetic]") ||
                target.closest("input") ||
                target.closest("textarea")
            ) {
                setIsHovering(false);
            }
        };

        const handleMouseLeave = () => {
            setIsVisible(false);
        };

        window.addEventListener("mousemove", moveCursor);
        document.addEventListener("mouseover", handleMouseOver);
        document.addEventListener("mouseout", handleMouseOut);
        document.documentElement.addEventListener("mouseleave", handleMouseLeave);

        // Trail animation loop
        const animateTrail = () => {
            const currentX = cursorX.get();
            const currentY = cursorY.get();

            trailRefs.current.forEach((point, i) => {
                const prev =
                    i === 0 ? { x: currentX, y: currentY } : trailRefs.current[i - 1];
                const ease = 0.15 - i * 0.02;
                point.x += (prev.x - point.x) * ease;
                point.y += (prev.y - point.y) * ease;

                const el = trailElements.current[i];
                if (el) {
                    el.style.transform = `translate(${point.x}px, ${point.y}px) translate(-50%, -50%)`;
                }
            });

            rafId.current = requestAnimationFrame(animateTrail);
        };
        rafId.current = requestAnimationFrame(animateTrail);

        return () => {
            window.removeEventListener("mousemove", moveCursor);
            document.removeEventListener("mouseover", handleMouseOver);
            document.removeEventListener("mouseout", handleMouseOut);
            document.documentElement.removeEventListener(
                "mouseleave",
                handleMouseLeave
            );
            cancelAnimationFrame(rafId.current);
        };
    }, [cursorX, cursorY]);

    if (isTouchDevice) return null;

    return (
        <div
            className="pointer-events-none fixed inset-0 z-[9999]"
            aria-hidden="true"
        >
            {/* Trail dots */}
            {trailRefs.current.map((_, i) => (
                <div
                    key={i}
                    ref={(el) => {
                        trailElements.current[i] = el;
                    }}
                    className="fixed top-0 left-0 rounded-full bg-plum/30"
                    style={{
                        width: `${6 - i}px`,
                        height: `${6 - i}px`,
                        opacity: isVisible ? 0.4 - i * 0.08 : 0,
                        transition: "opacity 0.3s ease",
                    }}
                />
            ))}

            {/* Inner dot */}
            <motion.div
                className="fixed top-0 left-0 rounded-full"
                style={{
                    x: cursorX,
                    y: cursorY,
                    translateX: "-50%",
                    translateY: "-50%",
                    width: isHovering ? 6 : 8,
                    height: isHovering ? 6 : 8,
                    backgroundColor: "#6C2E8E",
                    opacity: isVisible ? 1 : 0,
                    transition: "width 0.3s, height 0.3s, opacity 0.3s",
                }}
            />

            {/* Outer ring */}
            <motion.div
                className="fixed top-0 left-0 rounded-full border-[1.5px]"
                style={{
                    x: ringX,
                    y: ringY,
                    translateX: "-50%",
                    translateY: "-50%",
                    width: isHovering ? 56 : 40,
                    height: isHovering ? 56 : 40,
                    borderColor: isHovering
                        ? "rgba(198, 167, 94, 0.6)"
                        : "rgba(108, 46, 142, 0.35)",
                    backgroundColor: isHovering
                        ? "rgba(108, 46, 142, 0.06)"
                        : "transparent",
                    opacity: isVisible ? 1 : 0,
                    transition:
                        "width 0.35s cubic-bezier(0.25,0.46,0.45,0.94), height 0.35s cubic-bezier(0.25,0.46,0.45,0.94), border-color 0.35s, background-color 0.35s, opacity 0.3s",
                    mixBlendMode: "difference" as const,
                }}
            />
        </div>
    );
}
