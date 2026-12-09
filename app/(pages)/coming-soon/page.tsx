"use client";

import { useState, FormEvent, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { OnionLoop } from "@/app/components/icons/svgs";
import { FACEBOOK_URL, INSTAGRAM_URL, X_URL } from "@/app/constants/storeLinks";

type Status = "idle" | "success";

const socials = [
    { ariaLabel: "Facebook", href: FACEBOOK_URL, path: "M20 10C20 4.5 15.5 0 10 0C4.5 0 0 4.5 0 10C0 15 3.625 19.125 8.375 19.875V12.875H5.875V10H8.375V7.75C8.375 5.25 9.875 3.875 12.125 3.875C13.25 3.875 14.375 4.125 14.375 4.125V6.625H13.125C11.875 6.625 11.5 7.375 11.5 8.125V10H14.25L13.75 12.875H11.375V20C16.375 19.25 20 15 20 10Z" },
    { ariaLabel: "Instagram", href: INSTAGRAM_URL, path: "M10.375 1.875C13.125 1.875 13.5 1.875 14.625 1.875C15.625 1.875 16.125 2.125 16.5 2.25C17 2.5 17.375 2.625 17.75 3C18.125 3.375 18.375 3.75 18.5 4.25C18.625 4.625 18.75 5.125 18.875 6.125C18.875 7.25 18.875 7.5 18.875 10.375C18.875 13.25 18.875 13.5 18.875 14.625C18.875 15.625 18.625 16.125 18.5 16.5C18.25 17 18.125 17.375 17.75 17.75C17.375 18.125 17 18.375 16.5 18.5C16.125 18.625 15.625 18.75 14.625 18.875C13.5 18.875 13.25 18.875 10.375 18.875C7.5 18.875 7.25 18.875 6.125 18.875C5.125 18.875 4.625 18.625 4.25 18.5C3.75 18.25 3.375 18.125 3 17.75C2.625 17.375 2.375 17 2.25 16.5C2.125 16.125 2 15.625 1.875 14.625C1.875 13.5 1.875 13.25 1.875 10.375C1.875 7.5 1.875 7.25 1.875 6.125C1.875 5.125 2.125 4.625 2.25 4.25C2.5 3.75 2.625 3.375 3 3C3.375 2.625 3.75 2.375 4.25 2.25C4.625 2.125 5.125 2 6.125 1.875C7.25 1.875 7.625 1.875 10.375 1.875ZM10.375 0C7.5 0 7.25 0 6.125 0C5 0 4.25 0.250001 3.625 0.500001C3 0.750001 2.375 1.125 1.75 1.75C1.125 2.375 0.875001 2.875 0.500001 3.625C0.250001 4.25 0.125 5 0 6.125C0 7.25 0 7.625 0 10.375C0 13.25 0 13.5 0 14.625C0 15.75 0.250001 16.5 0.500001 17.125C0.750001 17.75 1.125 18.375 1.75 19C2.375 19.625 2.875 19.875 3.625 20.25C4.25 20.5 5 20.625 6.125 20.75C7.25 20.75 7.625 20.75 10.375 20.75C13.125 20.75 13.5 20.75 14.625 20.75C15.75 20.75 16.5 20.5 17.125 20.25C17.75 20 18.375 19.625 19 19C19.625 18.375 19.875 17.875 20.25 17.125C20.5 16.5 20.625 15.75 20.75 14.625C20.75 13.5 20.75 13.125 20.75 10.375C20.75 7.625 20.75 7.25 20.75 6.125C20.75 5 20.5 4.25 20.25 3.625C20 3 19.625 2.375 19 1.75C18.375 1.125 17.875 0.875001 17.125 0.500001C16.5 0.250001 15.75 0.125 14.625 0C13.5 0 13.25 0 10.375 0ZM10.375 5C7.375 5 5 7.375 5 10.375C5 13.375 7.375 15.75 10.375 15.75C13.375 15.75 15.75 13.375 15.75 10.375C15.75 7.375 13.375 5 10.375 5ZM10.375 13.875C8.5 13.875 6.875 12.375 6.875 10.375C6.875 8.5 8.375 6.875 10.375 6.875C12.25 6.875 13.875 8.375 13.875 10.375C13.875 12.25 12.25 13.875 10.375 13.875ZM15.875 6.125C16.5654 6.125 17.125 5.56536 17.125 4.875C17.125 4.18464 16.5654 3.625 15.875 3.625C15.1846 3.625 14.625 4.18464 14.625 4.875C14.625 5.56536 15.1846 6.125 15.875 6.125Z" },
    { ariaLabel: "X", href: X_URL, path: "M20 1.875C19.25 2.25 18.5 2.375 17.625 2.5C18.5 2 19.125 1.25 19.375 0.25C18.625 0.75 17.75 1 16.75 1.25C16 0.5 14.875 0 13.75 0C11.125 0 9.125 2.5 9.75 5C6.375 4.875 3.375 3.25 1.25 0.75C0.125 2.625 0.75 5 2.5 6.25C1.875 6.25 1.25 6 0.625 5.75C0.625 7.625 2 9.375 3.875 9.875C3.25 10 2.625 10.125 2 10C2.5 11.625 4 12.875 5.875 12.875C4.375 14 2.125 14.625 0 14.375C1.875 15.5 4 16.25 6.25 16.25C13.875 16.25 18.125 9.875 17.875 4C18.75 3.5 19.5 2.75 20 1.875Z" },
];

const svgProps = {
    width: 22,
    height: 22,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
};

const ScanPayIcon = () => (
    <svg {...svgProps}>
        <path d="M3 7V5a2 2 0 0 1 2-2h2" />
        <path d="M17 3h2a2 2 0 0 1 2 2v2" />
        <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
        <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
        <path d="M7 12h10" />
    </svg>
);

const SavingsIcon = () => (
    <svg {...svgProps}>
        <path d="M19 5c-1.5 0-2.8 1.4-3 2-3.5-1.5-11-.3-11 5 0 1.8 0 3 2 4.5V20h4v-2h3v2h4v-4c1-.5 1.7-1 2-2h2v-4h-2c0-1-.5-1.5-1-2V5z" />
        <path d="M2 9v1c0 1.1.9 2 2 2h1" />
        <path d="M16 11h.01" />
    </svg>
);

const SendMoneyIcon = () => (
    <svg {...svgProps}>
        <path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z" />
        <path d="m21.854 2.147-10.94 10.939" />
    </svg>
);

const AirtimeIcon = () => (
    <svg {...svgProps}>
        <rect width="14" height="20" x="5" y="2" rx="2" ry="2" />
        <path d="M12 18h.01" />
    </svg>
);

const floatingCards: {
    label: string;
    color: string;
    iconColor: string;
    icon: ReactNode;
    position: string;
    duration: string;
    delay: string;
}[] = [
        { label: "Scan To Pay", color: "bg-(--primary)", iconColor: "text-white", icon: <ScanPayIcon />, position: "top-[8%] left-0 md:-left-6", duration: "5s", delay: "0s" },
        { label: "Savings", color: "bg-(--text-secondary)", iconColor: "text-white", icon: <SavingsIcon />, position: "top-[28%] right-0 md:-right-4", duration: "6s", delay: "-1.5s" },
        { label: "Send Money", color: "bg-[#CCEA6F]", iconColor: "text-(--primary)", icon: <SendMoneyIcon />, position: "top-[55%] left-0 md:-left-10", duration: "5.5s", delay: "-3s" },
        { label: "Buy Airtime", color: "bg-(--primary-light)", iconColor: "text-white", icon: <AirtimeIcon />, position: "bottom-[8%] right-2 md:-right-2", duration: "6.5s", delay: "-4.5s" },
    ];

export default function ComingSoonPage() {
    const [email, setEmail] = useState("");
    const [error, setError] = useState("");
    const [status, setStatus] = useState<Status>("idle");

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        setError("");
        setStatus("idle");

        if (!email) {
            setError("Email field is required.");
            return;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            setError("Please enter a valid email address.");
            return;
        }

        setStatus("success");
        setEmail("");
    };

    return (
        <div className="h-[100dvh] w-full bg-white">
            <style>{`
                @keyframes cs-float {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-14px); }
                }
                .cs-float { animation: cs-float 6s ease-in-out infinite; }
                @media (prefers-reduced-motion: reduce) {
                    .cs-float { animation: none; }
                }
            `}</style>

            <section className="about-gradient relative min-h-[calc(100dvh)] md:min-h-[calc(100dvh)] overflow-hidden px-6 md:px-16 py-8 md:py-10 flex flex-col">
                <div className="absolute -top-24 -left-24 w-72 h-72 md:w-100 md:h-100 rounded-full border-40 md:border-60 border-white/30 pointer-events-none" />

                <header className="relative z-10">
                    <Link href="/" aria-label="OnionLoop Home" className="inline-block">
                        <OnionLoop />
                    </Link>
                </header>

                <div className="relative z-10 flex-1 grid grid-cols-1 md:grid-cols-2 items-center gap-10 py-10">
                    <div className="flex flex-col gap-8">
                        <div className="space-y-6">
                            <div className="flex items-center gap-4">
                                <span className="w-16 md:w-20 h-px bg-(--primary)" />
                                <p className="text-2xl md:text-3xl text-(--text-main) font-poppins">Coming Soon</p>
                            </div>

                            <h1 className="text-4xl md:text-6xl font-bold leading-tight font-poppins text-(--primary)">
                                Get Notified <br /> When we Launch
                            </h1>

                            <p className="text-base md:text-lg text-(--text-tertiary) max-w-md">
                                The Onionloop app is almost ready for the App Store and Google Play. Drop your email and we&apos;ll tell you the moment it&apos;s live.
                            </p>
                        </div>

                        <div className="w-full max-w-xl">
                            <form
                                onSubmit={handleSubmit}
                                className="flex items-center gap-2 p-2 rounded-full border border-(--primary) bg-white/60 focus-within:ring-1 focus-within:ring-(--primary)"
                            >
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="Enter your email address"
                                    aria-label="Email address"
                                    className="flex-1 min-w-0 bg-transparent px-4 md:px-6 py-3 text-sm md:text-base outline-none text-(--text-main) placeholder:text-(--text-tertiary)"
                                />
                                <button
                                    type="submit"
                                    className="shrink-0 bg-(--primary) text-white font-semibold text-sm md:text-lg px-6 md:px-10 py-3 md:py-4 rounded-full hover:bg-(--primary)/90 transition-colors"
                                >
                                    Notify Me
                                </button>
                            </form>

                            {error && <p className="mt-2 pl-4 text-xs text-red-500 font-medium">{error}</p>}
                            {status === "success" && (
                                <p className="mt-2 pl-4 text-xs text-green-600 font-medium">
                                    Thank you! We&apos;ll let you know when we launch.
                                </p>
                            )}
                        </div>
                    </div>

                    <div className="relative w-full max-w-md md:max-w-none mx-auto h-100 md:h-150">
                        <Image
                            src="/mobileapp.png"
                            alt="Onionloop app preview"
                            fill
                            priority
                            className="object-contain blur-[3px]"
                            sizes="(max-width: 768px) 100vw, 50vw"
                        />

                        {floatingCards.map((card) => (
                            <div
                                key={card.label}
                                className={`absolute ${card.position}`}
                            >
                                <div
                                    className="cs-float flex items-center gap-3 bg-white rounded-xl shadow-lg px-3 py-3 pr-6"
                                    style={{ animationDuration: card.duration, animationDelay: card.delay }}
                                >
                                    <span className={`w-10 h-10 rounded-lg flex items-center justify-center ${card.color} ${card.iconColor}`}>
                                        {card.icon}
                                    </span>
                                    <div className="flex flex-col gap-2">
                                        <span className="text-xs font-medium text-(--text-main)">{card.label}</span>
                                        <span className="w-24 h-1.5 rounded-full bg-(--primary)/10 overflow-hidden">
                                            <span className={`block h-full w-3/4 rounded-full ${card.color}`} />
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <footer className="relative z-10 flex items-center gap-3">
                    {socials.map((item) => (
                        <a
                            key={item.ariaLabel}
                            aria-label={item.ariaLabel}
                            href={item.href.trim() || "#"}
                            {...(item.href.trim() ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                            className="w-9 h-9 bg-(--primary) rounded-full flex items-center justify-center hover:bg-(--primary)/80 transition-colors"
                        >
                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d={item.path} fill="white" />
                            </svg>
                        </a>
                    ))}
                </footer>
            </section>
        </div>
    );
}