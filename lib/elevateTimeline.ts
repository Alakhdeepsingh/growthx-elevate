import { gsap } from "gsap";

export const createElevateTimeline = (root: HTMLElement) => {
    const star = root.querySelector(".star-container");
    const glow = root.querySelector(".star-glow");
    const sparks = root.querySelectorAll(".spark");
    const textWrap = root.querySelector(".text-container");
    const text = root.querySelector(".text");

    const tl = gsap.timeline({ paused: true });

    /* INITIAL STATES */
    gsap.set(star, { scale: 0, rotation: -120 });
    gsap.set(glow, { opacity: 0, scale: 0.6 });
    gsap.set(textWrap, { opacity: 0, y: 16 });
    gsap.set(text, { opacity: 0, filter: "blur(10px)" });

    // RADIAL SPARK SETUP (VIDEO-LIKE)
    gsap.set(sparks, {
        opacity: 0,
        scale: 1,
        x: 0,
        y: 0,
    });

    /* 🔹 SPARK BURST (CENTER → OUTWARD) */
    tl.to(sparks, {
        opacity: 1,
        duration: 0.04,
    }, 0)
        .to(sparks, {
            x: () => gsap.utils.random(-120, 120),
            y: () => gsap.utils.random(-120, 120),
            opacity: 0,
            duration: 0.35,
            ease: "power2.out",
        }, 0);

    /* 🔹 STAR SNAP POP */
    tl.to(star, {
        scale: 1.25,
        rotation: 0,
        duration: 0.22,
        ease: "back.out(4)",
    }, 0.06)
        .to(star, {
            scale: 1,
            duration: 0.16,
            ease: "power3.out",
        });

    /* 🔹 GLOW ENERGY FLASH */
    tl.to(glow, {
        opacity: 1,
        scale: 1.8,
        duration: 0.12,
        ease: "power1.out",
    }, 0.08)
        .to(glow, {
            opacity: 0,
            scale: 2.6,
            duration: 0.28,
            ease: "power2.out",
        });

    /* 🔹 TEXT REVEAL (SYNCED WITH STAR SETTLE) */
    tl.to(textWrap, {
        opacity: 1,
        y: 0,
        duration: 0.32,
        ease: "power3.out",
    }, 0.24)
        .to(text, {
            opacity: 1,
            filter: "blur(0px)",
            duration: 0.3,
            ease: "power2.out",
        }, "<");

    /* 🔹 HOLD */
    tl.to({}, { duration: 0.6 });

    /* 🔹 FADE OUT */
    tl.to(root, {
        opacity: 0,
        duration: 0.45,
        ease: "power1.inOut",
    });

    return tl;
};
