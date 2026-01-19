"use client";

import { useEffect, useRef } from "react";
import { createElevateTimeline } from "@/lib/elevateTimeline";

export default function ElevateAnimation() {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!ref.current) return;

        const tl = createElevateTimeline(ref.current);
        tl.play();

        return () => {
            tl.kill();
        };
    }, []);

    return (
        <div
            ref={ref}
            className="relative h-screen w-screen flex flex-col items-center justify-center bg-black text-white overflow-hidden"
        >
            {/* 🔹 Sparks (CENTER-BASED, VIDEO-LIKE) */}
            <div className="sparks absolute inset-0 flex items-center justify-center pointer-events-none">
                {Array.from({ length: 10 }).map((_, i) => (
                    <span
                        key={i}
                        className="spark absolute h-[2px] w-[2px] rounded-full bg-white"
                    />
                ))}
            </div>

            {/* 🔹 Star */}
            <div className="star-container relative">
                <div
                    className="star-glow absolute inset-0 blur-xl"
                    style={{
                        background:
                            "radial-gradient(circle, rgba(255,255,255,0.8) 0%, transparent 70%)",
                    }}
                />
                <svg
                    className="star w-24 h-24 fill-white drop-shadow-2xl"
                    viewBox="0 0 100 100"
                >
                    <polygon points="50,0 61,39 100,50 61,61 50,100 39,61 0,50 39,39" />
                </svg>
            </div>

            {/* 🔹 Text */}
            <div className="text-container mt-8">
                <div className="text text-4xl tracking-[0.3em] font-bold">
                    ELEVATE
                </div>
            </div>
        </div>
    );
}
