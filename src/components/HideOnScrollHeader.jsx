import React, { useEffect, useRef, useState } from "react";

/**
 * Hides the header while scrolling down and shows it when scrolling up (or at the top).
 * Usage: place your header content inside this component.
 */
export default function HideOnScrollHeader({ children }) {
    const [show, setShow] = useState(true);
    const [scrolled, setScrolled] = useState(false); // for shadow/background after top
    const lastYRef = useRef(0);
    const tickingRef = useRef(false);

    useEffect(() => {
        const onScroll = () => {
        const y = window.scrollY || window.pageYOffset;

        if (!tickingRef.current) {
            window.requestAnimationFrame(() => {
            const lastY = lastYRef.current;
            const isScrollingDown = y > lastY;

            // Add a tiny threshold to avoid jitter on minor moves
            const delta = Math.abs(y - lastY);

            // At/near top → always show
            if (y <= 8) {
                setShow(true);
                setScrolled(false);
            } else {
                setScrolled(true);
                if (delta > 2) {
                // Hide on scroll DOWN, show on scroll UP
                setShow(!isScrollingDown);
                }
            }

            lastYRef.current = y;
            tickingRef.current = false;
            });

            tickingRef.current = true;
        }
        };

        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <div
        className={[
            "sticky top-0 z-50",
            "transition-transform duration-300 ease-out will-change-transform",
            show ? "translate-y-0" : "-translate-y-full",
            // Subtle style change once you've scrolled past the top
            scrolled ? "backdrop-blur bg-green-300/85 shadow" : "bg-green-300/80",
        ].join(" ")}
        >
        {children}
        </div>
    );
    }
