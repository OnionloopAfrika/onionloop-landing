"use client";

import { useState, FormEvent, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { OnionLoop } from "@/app/components/icons/svgs";
import { FACEBOOK_URL, INSTAGRAM_URL, X_URL, LINKEDIN_URL } from "@/app/constants/storeLinks";

type Status = "idle" | "success";

const socials = [
    { ariaLabel: "Facebook", href: FACEBOOK_URL, viewBox: "0 0 20 20", size: 20, path: "M20 10C20 4.5 15.5 0 10 0C4.5 0 0 4.5 0 10C0 15 3.625 19.125 8.375 19.875V12.875H5.875V10H8.375V7.75C8.375 5.25 9.875 3.875 12.125 3.875C13.25 3.875 14.375 4.125 14.375 4.125V6.625H13.125C11.875 6.625 11.5 7.375 11.5 8.125V10H14.25L13.75 12.875H11.375V20C16.375 19.25 20 15 20 10Z" },
    { ariaLabel: "X", href: X_URL, viewBox: "0 0 24 24", size: 18, path: "M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" },
    { ariaLabel: "Instagram", href: INSTAGRAM_URL, viewBox: "0 0 21 21", size: 20, path: "M10.375 1.875C13.125 1.875 13.5 1.875 14.625 1.875C15.625 1.875 16.125 2.125 16.5 2.25C17 2.5 17.375 2.625 17.75 3C18.125 3.375 18.375 3.75 18.5 4.25C18.625 4.625 18.75 5.125 18.875 6.125C18.875 7.25 18.875 7.5 18.875 10.375C18.875 13.25 18.875 13.5 18.875 14.625C18.875 15.625 18.625 16.125 18.5 16.5C18.25 17 18.125 17.375 17.75 17.75C17.375 18.125 17 18.375 16.5 18.5C16.125 18.625 15.625 18.75 14.625 18.875C13.5 18.875 13.25 18.875 10.375 18.875C7.5 18.875 7.25 18.875 6.125 18.875C5.125 18.875 4.625 18.625 4.25 18.5C3.75 18.25 3.375 18.125 3 17.75C2.625 17.375 2.375 17 2.25 16.5C2.125 16.125 2 15.625 1.875 14.625C1.875 13.5 1.875 13.25 1.875 10.375C1.875 7.5 1.875 7.25 1.875 6.125C1.875 5.125 2.125 4.625 2.25 4.25C2.5 3.75 2.625 3.375 3 3C3.375 2.625 3.75 2.375 4.25 2.25C4.625 2.125 5.125 2 6.125 1.875C7.25 1.875 7.625 1.875 10.375 1.875ZM10.375 0C7.5 0 7.25 0 6.125 0C5 0 4.25 0.250001 3.625 0.500001C3 0.750001 2.375 1.125 1.75 1.75C1.125 2.375 0.875001 2.875 0.500001 3.625C0.250001 4.25 0.125 5 0 6.125C0 7.25 0 7.625 0 10.375C0 13.25 0 13.5 0 14.625C0 15.75 0.250001 16.5 0.500001 17.125C0.750001 17.75 1.125 18.375 1.75 19C2.375 19.625 2.875 19.875 3.625 20.25C4.25 20.5 5 20.625 6.125 20.75C7.25 20.75 7.625 20.75 10.375 20.75C13.125 20.75 13.5 20.75 14.625 20.75C15.75 20.75 16.5 20.5 17.125 20.25C17.75 20 18.375 19.625 19 19C19.625 18.375 19.875 17.875 20.25 17.125C20.5 16.5 20.625 15.75 20.75 14.625C20.75 13.5 20.75 13.125 20.75 10.375C20.75 7.625 20.75 7.25 20.75 6.125C20.75 5 20.5 4.25 20.25 3.625C20 3 19.625 2.375 19 1.75C18.375 1.125 17.875 0.875001 17.125 0.500001C16.5 0.250001 15.75 0.125 14.625 0C13.5 0 13.25 0 10.375 0ZM10.375 5C7.375 5 5 7.375 5 10.375C5 13.375 7.375 15.75 10.375 15.75C13.375 15.75 15.75 13.375 15.75 10.375C15.75 7.375 13.375 5 10.375 5ZM10.375 13.875C8.5 13.875 6.875 12.375 6.875 10.375C6.875 8.5 8.375 6.875 10.375 6.875C12.25 6.875 13.875 8.375 13.875 10.375C13.875 12.25 12.25 13.875 10.375 13.875ZM15.875 6.125C16.5654 6.125 17.125 5.56536 17.125 4.875C17.125 4.18464 16.5654 3.625 15.875 3.625C15.1846 3.625 14.625 4.18464 14.625 4.875C14.625 5.56536 15.1846 6.125 15.875 6.125Z" },
    { ariaLabel: "LinkedIn", href: LINKEDIN_URL, viewBox: "0 0 20 20", size: 20, path: "M4.50001 20H0.249996V6.625H4.50001V20ZM2.375 4.75C1 4.75 0 3.75 0 2.375C0 1 1.125 0 2.375 0C3.75 0 4.75 1 4.75 2.375C4.75 3.75 3.75 4.75 2.375 4.75ZM20 20H15.75V12.75C15.75 10.625 14.875 10 13.625 10C12.375 10 11.125 11 11.125 12.875V20H6.875V6.625H10.875V8.5C11.25 7.625 12.75 6.25 14.875 6.25C17.25 6.25 19.75 7.625 19.75 11.75V20H20Z" },
];

const SendMoneyIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 9 9" fill="none">
        <mask id="stroke0_12810_38280" fill="white">
            <path d="M7.06436 2.63902L6.0571 5.67088C5.37552 7.70891 4.26417 7.70891 3.58595 5.67088L3.28713 4.77106L2.3873 4.47224C0.349276 3.79401 0.349276 2.67931 2.3873 2.00109L5.41581 0.990467C6.77561 0.540556 7.51763 1.27922 7.06436 2.63902ZM5.258 2.53158L3.97542 3.80744C3.92506 3.85781 3.90156 3.9216 3.90156 3.98539C3.90156 4.04919 3.92506 4.11298 3.97542 4.16334C4.07279 4.26071 4.23395 4.26071 4.33132 4.16334L5.6139 2.88748C5.71127 2.79011 5.71127 2.62895 5.6139 2.53158C5.51653 2.43421 5.35537 2.43421 5.258 2.53158Z" />
        </mask>
        <path d="M7.06436 2.63902L6.0571 5.67088C5.37552 7.70891 4.26417 7.70891 3.58595 5.67088L3.28713 4.77106L2.3873 4.47224C0.349276 3.79401 0.349276 2.67931 2.3873 2.00109L5.41581 0.990467C6.77561 0.540556 7.51763 1.27922 7.06436 2.63902ZM5.258 2.53158L3.97542 3.80744C3.92506 3.85781 3.90156 3.9216 3.90156 3.98539C3.90156 4.04919 3.92506 4.11298 3.97542 4.16334C4.07279 4.26071 4.23395 4.26071 4.33132 4.16334L5.6139 2.88748C5.71127 2.79011 5.71127 2.62895 5.6139 2.53158C5.51653 2.43421 5.35537 2.43421 5.258 2.53158Z" strokeWidth="1.20872" stroke="#04802E" mask="url(#stroke0_12810_38280)" />
    </svg>
);

const AirtimeIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 9 9" fill="none">
        <path d="M8.31 2.265V6.295C8.31 7.907 7.80625 8.31 5.79125 8.31H2.76875C0.75375 8.31 0.25 7.907 0.25 6.295V2.265C0.25 0.653 0.75375 0.25 2.76875 0.25H5.79125C7.80625 0.25 8.31 0.653 8.31 2.265Z" strokeWidth="0.5" strokeLinecap="round" strokeLinejoin="round" stroke="white" />
        <path d="M5.28746 1.66052H3.27246" strokeWidth="0.5" strokeLinecap="round" strokeLinejoin="round" stroke="white" />
        <path d="M5.06089 6.51668C5.06089 6.86166 4.71131 7.14133 4.28008 7.14133C3.84885 7.14133 3.49927 6.86166 3.49927 6.51668C3.49927 6.17169 3.84885 5.89203 4.28008 5.89203C4.71131 5.89203 5.06089 6.17169 5.06089 6.51668Z" strokeWidth="0.5" strokeLinecap="round" strokeLinejoin="round" stroke="white" />
    </svg>
);

const SavingsIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 9 9" fill="none">
        <path d="M2.17715 6.71667C2.0614 6.71667 1.95304 6.67839 1.85207 6.60182C1.75109 6.52525 1.68527 6.43122 1.6546 6.31972C1.51467 5.82358 1.40317 5.41196 1.32011 5.08486C1.23682 4.75798 1.17189 4.48159 1.12532 4.25569C1.07853 4.02978 1.04719 3.83657 1.03129 3.67604C1.01539 3.51551 1.00745 3.35364 1.00745 3.19042C1.00745 2.77018 1.15432 2.41319 1.44806 2.11945C1.7418 1.82571 2.09868 1.67895 2.5187 1.67917H4.36578C4.5169 1.47767 4.69467 1.31535 4.89908 1.19222C5.10349 1.06908 5.31753 1.00751 5.5412 1.00751C5.58642 1.00751 5.62571 1.02419 5.65907 1.05755C5.69243 1.09091 5.70911 1.1302 5.70911 1.17542C5.70911 1.18751 5.7071 1.19848 5.70307 1.20834C5.69904 1.21819 5.69568 1.23072 5.69299 1.24595C5.66613 1.31603 5.63971 1.39696 5.61374 1.48876C5.58777 1.58055 5.56056 1.70794 5.53213 1.87093L6.51578 2.85459H6.78109C6.85923 2.85459 6.92393 2.88034 6.9752 2.93183C7.02648 2.98333 7.05222 3.04803 7.05245 3.12594V4.41756C7.05245 4.47734 7.03577 4.53096 7.00241 4.57842C6.96905 4.62589 6.92237 4.65925 6.86236 4.6785L6.1682 4.90687L5.74202 6.32845C5.70598 6.44823 5.63993 6.54282 5.54388 6.61223C5.44761 6.68186 5.33902 6.71667 5.21812 6.71667H4.90815C4.75814 6.71667 4.63019 6.66384 4.52429 6.55816C4.41862 6.45249 4.36578 6.32453 4.36578 6.1743V6.04501H3.02245V6.1743C3.02245 6.32431 2.96961 6.45226 2.86393 6.55816C2.75826 6.66384 2.63019 6.71667 2.47974 6.71667H2.17715ZM5.55463 3.53969C5.60612 3.4882 5.63187 3.42775 5.63187 3.35834C5.63187 3.28894 5.60612 3.22849 5.55463 3.17699C5.50314 3.1255 5.44269 3.09975 5.37328 3.09975C5.30387 3.09975 5.24342 3.1255 5.19193 3.17699C5.14044 3.22849 5.11469 3.28894 5.11469 3.35834C5.11469 3.42775 5.14044 3.4882 5.19193 3.53969C5.24342 3.59119 5.30387 3.61693 5.37328 3.61693C5.44269 3.61693 5.50314 3.59119 5.55463 3.53969ZM4.19786 2.85459C4.24578 2.85459 4.28574 2.83858 4.31776 2.80657C4.34977 2.77455 4.36578 2.73459 4.36578 2.68667C4.36578 2.63876 4.34977 2.5988 4.31776 2.56678C4.28574 2.53477 4.24578 2.51876 4.19786 2.51876H2.85453C2.80684 2.51876 2.76688 2.53477 2.73464 2.56678C2.7024 2.5988 2.68639 2.63876 2.68661 2.68667C2.68684 2.73459 2.70284 2.77455 2.73464 2.80657C2.76643 2.83858 2.80639 2.85459 2.85453 2.85459H4.19786Z" fill="white" />
    </svg>
);

const ScanPayIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 9 9" fill="none">
        <use href="#stroke0_12810_97535" fill="#F5FFFD" />
        <mask id="stroke1_12810_97535" fill="white">
            <use href="#stroke0_12810_97535" />
        </mask>
        <path d="M0.671675 3.27438C0.533983 3.27438 0.4198 3.1602 0.4198 3.02251V2.18292C0.4198 1.20901 1.21237 0.4198 2.18292 0.4198H3.02251C3.1602 0.4198 3.27438 0.533983 3.27438 0.671675C3.27438 0.809366 3.1602 0.92355 3.02251 0.92355H2.18292C1.48775 0.92355 0.92355 1.48775 0.92355 2.18292V3.02251C0.92355 3.1602 0.809366 3.27438 0.671675 3.27438Z" strokeWidth="3.55351" stroke="#F5FFFD" mask="url(#stroke1_12810_97535)" />
        <use href="#stroke2_12810_97535" fill="#F5FFFD" />
        <mask id="stroke3_12810_97535" fill="white">
            <use href="#stroke2_12810_97535" />
        </mask>
        <path d="M7.38835 3.27438C7.25066 3.27438 7.13648 3.1602 7.13648 3.02251V2.18292C7.13648 1.48775 6.57228 0.92355 5.8771 0.92355H5.03752C4.89983 0.92355 4.78564 0.809366 4.78564 0.671675C4.78564 0.533983 4.89983 0.4198 5.03752 0.4198H5.8771C6.84766 0.4198 7.64023 1.20901 7.64023 2.18292V3.02251C7.64023 3.1602 7.52604 3.27438 7.38835 3.27438Z" strokeWidth="3.55351" stroke="#F5FFFD" mask="url(#stroke3_12810_97535)" />
        <path d="M5.87709 7.64021H5.37334C5.23564 7.64021 5.12146 7.52603 5.12146 7.38834C5.12146 7.25064 5.23564 7.13646 5.37334 7.13646H5.87709C6.57226 7.13646 7.13646 6.57226 7.13646 5.87709V5.37334C7.13646 5.23564 7.25064 5.12146 7.38834 5.12146C7.52603 5.12146 7.64021 5.23564 7.64021 5.37334V5.87709C7.64021 6.851 6.84764 7.64021 5.87709 7.64021Z" fill="#F5FFFD" />
        <path d="M3.02251 7.64023H2.18292C1.21237 7.64023 0.4198 6.85102 0.4198 5.8771V5.03752C0.4198 4.89983 0.533983 4.78564 0.671675 4.78564C0.809366 4.78564 0.92355 4.89983 0.92355 5.03752V5.8771C0.92355 6.57228 1.48775 7.13648 2.18292 7.13648H3.02251C3.1602 7.13648 3.27438 7.25066 3.27438 7.38835C3.27438 7.52604 3.1602 7.64023 3.02251 7.64023Z" fill="#F5FFFD" />
        <path d="M3.02256 1.76312H2.35089C1.96804 1.76312 1.76318 1.96462 1.76318 2.35083V3.0225C1.76318 3.40871 1.96804 3.61021 2.35089 3.61021H3.02256C3.40541 3.61021 3.61027 3.40871 3.61027 3.0225V2.35083C3.61027 1.96462 3.40541 1.76312 3.02256 1.76312Z" fill="#F5FFFD" />
        <path d="M5.7092 1.76312H5.03754C4.65469 1.76312 4.44983 1.96462 4.44983 2.35083V3.0225C4.44983 3.40871 4.65469 3.61021 5.03754 3.61021H5.7092C6.09205 3.61021 6.29691 3.40871 6.29691 3.0225V2.35083C6.29691 1.96462 6.09205 1.76312 5.7092 1.76312Z" fill="#F5FFFD" />
        <path d="M3.02256 4.44977H2.35089C1.96804 4.44977 1.76318 4.65127 1.76318 5.03748V5.70914C1.76318 6.09535 1.96804 6.29685 2.35089 6.29685H3.02256C3.40541 6.29685 3.61027 6.09535 3.61027 5.70914V5.03748C3.61027 4.65127 3.40541 4.44977 3.02256 4.44977Z" fill="#F5FFFD" />
        <path d="M5.7092 4.44977H5.03754C4.65469 4.44977 4.44983 4.65127 4.44983 5.03748V5.70914C4.44983 6.09535 4.65469 6.29685 5.03754 6.29685H5.7092C6.09205 6.29685 6.29691 6.09535 6.29691 5.70914V5.03748C6.29691 4.65127 6.09205 4.44977 5.7092 4.44977Z" fill="#F5FFFD" />
        <defs>
            <path id="stroke0_12810_97535" d="M0.671675 3.27438C0.533983 3.27438 0.4198 3.1602 0.4198 3.02251V2.18292C0.4198 1.20901 1.21237 0.4198 2.18292 0.4198H3.02251C3.1602 0.4198 3.27438 0.533983 3.27438 0.671675C3.27438 0.809366 3.1602 0.92355 3.02251 0.92355H2.18292C1.48775 0.92355 0.92355 1.48775 0.92355 2.18292V3.02251C0.92355 3.1602 0.809366 3.27438 0.671675 3.27438Z" />
            <path id="stroke2_12810_97535" d="M7.38835 3.27438C7.25066 3.27438 7.13648 3.1602 7.13648 3.02251V2.18292C7.13648 1.48775 6.57228 0.92355 5.8771 0.92355H5.03752C4.89983 0.92355 4.78564 0.809366 4.78564 0.671675C4.78564 0.533983 4.89983 0.4198 5.03752 0.4198H5.8771C6.84766 0.4198 7.64023 1.20901 7.64023 2.18292V3.02251C7.64023 3.1602 7.52604 3.27438 7.38835 3.27438Z" />
        </defs>
    </svg>
);

const floatingCards: {
    label: string;
    iconBg: string;
    barColor: string;
    icon: ReactNode;
    position: string;
    duration: string;
    delay: string;
}[] = [
        { label: "Send Money", iconBg: "bg-[#E7F6EC]", barColor: "bg-[#04802E]", icon: <SendMoneyIcon />, position: "top-[2%] left-0 md:top-[5%] md:-left-[12%]", duration: "5s", delay: "0s" },
        { label: "Savings", iconBg: "bg-[#04802E]", barColor: "bg-[#04802E]", icon: <SavingsIcon />, position: "top-[8%] right-0 md:-right-[16%]", duration: "6s", delay: "-1.5s" },
        { label: "Buy Airtime", iconBg: "bg-[#04802E]", barColor: "bg-[#04802E]", icon: <AirtimeIcon />, position: "top-[70%] left-0 md:-left-[22%]", duration: "5.5s", delay: "-3s" },
        { label: "Scan To Pay", iconBg: "bg-[#024E44]", barColor: "bg-[#024E44]", icon: <ScanPayIcon />, position: "top-[78%] right-0 md:top-[74%] md:-right-[21%]", duration: "6.5s", delay: "-4.5s" },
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

            <section className="about-gradient relative min-h-[calc(100dvh)] md:min-h-[calc(100dvh)] overflow-hidden px-6 md:px-20 py-8 md:py-12 flex flex-col">
                <header className="relative z-10">
                    <Link href="/" aria-label="OnionLoop Home" className="inline-block">
                        <OnionLoop />
                    </Link>
                </header>

                <div className="relative z-10 flex-1 grid grid-cols-1 md:grid-cols-2 items-center gap-10 py-10">
                    <div className="flex flex-col gap-10">
                        <div className="space-y-6">
                            <div className="flex items-center gap-4">
                                <span className="w-16 md:w-21 h-px bg-(--primary)" />
                                <p className="text-xl md:text-2xl text-(--text-main) font-poppins">Coming Soon</p>
                            </div>

                            <h1 className="text-4xl md:text-6xl font-bold leading-[1.3] font-poppins text-(--text-secondary)">
                                Something Great <br /> Is Coming.
                            </h1>

                            <p className="text-lg md:text-xl leading-normal text-(--text-main) max-w-xl">
                                We are getting ready to bring something exciting your way. Stay tuned and be among the first to experience it on IOS and Google Play.
                            </p>
                        </div>

                        <div className="w-full max-w-md">
                            <form
                                onSubmit={handleSubmit}
                                className="flex items-stretch rounded-lg border border-gray-300 bg-white focus-within:ring-1 focus-within:ring-(--primary)"
                            >
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="Email address"
                                    aria-label="Email address"
                                    className="flex-1 min-w-0 bg-transparent px-4 py-4 text-sm md:text-base outline-none rounded-lg text-(--text-main) placeholder:text-(--text-tertiary)"
                                />
                                <button
                                    type="submit"
                                    className="shrink-0 bg-(--primary) text-white font-medium text-sm md:text-base px-5 md:px-6 rounded-lg hover:bg-(--primary)/90 transition-colors"
                                >
                                    Notify me
                                </button>
                            </form>

                            {error && <p className="mt-2 text-xs text-red-500 font-medium">{error}</p>}
                            {status === "success" && (
                                <p className="mt-2 text-xs text-green-600 font-medium">
                                    Thank you! We&apos;ll let you know when we launch.
                                </p>
                            )}
                        </div>
                    </div>

                    <div className="relative w-full max-w-md md:max-w-lg mx-auto aspect-[2375/2067]">
                        <Image
                            src="/mobileapp.png"
                            alt="Onionloop app preview"
                            fill
                            priority
                            className="object-contain"
                            sizes="(max-width: 768px) 100vw, 40vw"
                        />

                        {floatingCards.map((card) => (
                            <div
                                key={card.label}
                                className={`absolute ${card.position}`}
                            >
                                <div
                                    className="cs-float flex items-center gap-3 bg-white rounded-lg px-3 py-2.5 w-[150px]"
                                    style={{ animationDuration: card.duration, animationDelay: card.delay }}
                                >
                                    <span className={`w-6 h-6 shrink-0 rounded-full flex items-center justify-center ${card.iconBg}`}>
                                        {card.icon}
                                    </span>
                                    <div className="flex flex-col gap-1.5">
                                        <span className="text-xs font-medium text-(--text-main)">{card.label}</span>
                                        <span className="w-[88px] h-1 rounded-full bg-(--primary)/10 overflow-hidden">
                                            <span className={`block h-full w-1/2 rounded-full ${card.barColor}`} />
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <footer className="relative z-10 flex flex-col gap-4">
                    <p className="text-lg text-(--text-tertiary)">Connect with us</p>
                    <div className="flex items-center gap-3">
                        {socials.map((item) => (
                            <a
                                key={item.ariaLabel}
                                aria-label={item.ariaLabel}
                                href={item.href.trim() || "#"}
                                {...(item.href.trim() ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                                className="w-10 h-10 bg-(--primary) rounded-full flex items-center justify-center hover:bg-(--primary)/80 transition-colors"
                            >
                                <svg width={item.size} height={item.size} viewBox={item.viewBox} fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d={item.path} fill="white" />
                                </svg>
                            </a>
                        ))}
                    </div>
                </footer>
            </section>
        </div>
    );
}