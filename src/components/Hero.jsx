import { useState, useEffect } from 'react';
import ParticleField from './ParticleField';

const typingPhrases = [
    'Innovation',
    'Collaboration',
    'Open Source',
    'Cloud Native',
    'AI Powered',
];

function useTypingEffect(phrases, typingSpeed = 100, deletingSpeed = 60, pauseTime = 2000) {
    const [text, setText] = useState('');
    const [phraseIndex, setPhraseIndex] = useState(0);
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        const current = phrases[phraseIndex];
        let timeout;

        if (!isDeleting && text === current) {
            timeout = setTimeout(() => setIsDeleting(true), pauseTime);
        } else if (isDeleting && text === '') {
            setIsDeleting(false);
            setPhraseIndex((prev) => (prev + 1) % phrases.length);
        } else {
            timeout = setTimeout(() => {
                setText(isDeleting ? current.substring(0, text.length - 1) : current.substring(0, text.length + 1));
            }, isDeleting ? deletingSpeed : typingSpeed);
        }

        return () => clearTimeout(timeout);
    }, [text, isDeleting, phraseIndex, phrases, typingSpeed, deletingSpeed, pauseTime]);

    return text;
}

function AnimatedCounter({ target, suffix = '', duration = 2000 }) {
    const [count, setCount] = useState(0);
    const [started, setStarted] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setStarted(true), 500);
        return () => clearTimeout(timer);
    }, []);

    useEffect(() => {
        if (!started) return;
        const steps = 60;
        const increment = target / steps;
        let current = 0;
        const interval = setInterval(() => {
            current += increment;
            if (current >= target) {
                setCount(target);
                clearInterval(interval);
            } else {
                setCount(Math.floor(current));
            }
        }, duration / steps);
        return () => clearInterval(interval);
    }, [started, target, duration]);

    return <>{count}{suffix}</>;
}

export default function Hero() {
    const typedText = useTypingEffect(typingPhrases);

    return (
        <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-slate-50 via-white to-gray-50 dark:from-surface-darker dark:via-surface-dark dark:to-surface-darker">
            {/* Interactive particle background */}
            <ParticleField />

            {/* Gradient mesh + orbs */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {/* Gradient mesh orb */}
                <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full bg-gradient-to-br from-primary/8 to-neon/5 dark:from-primary/5 dark:to-neon/3 blur-[120px] animate-mesh" />
                <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-gradient-to-br from-accent/8 to-primary/5 dark:from-accent/4 dark:to-primary/3 blur-[120px] animate-mesh" style={{ animationDelay: '7s' }} />

                {/* Radial fade */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,transparent_20%,rgba(255,255,255,0.7)_80%)] dark:bg-[radial-gradient(circle_at_50%_50%,transparent_20%,rgba(2,6,23,0.7)_80%)]" />
            </div>

            <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center pt-10">
                {/* Badge */}
                <div className="inline-flex items-center gap-2.5 bg-white/80 dark:bg-white/5 backdrop-blur-sm text-gray-700 dark:text-gray-300 px-5 py-2.5 rounded-full text-sm font-medium mt-6 mb-10 animate-slide-up border border-gray-200/60 dark:border-gray-700/40 shadow-sm">
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald opacity-75" />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald" />
                    </span>
                    Microsoft Club — Web Development Team
                </div>

                {/* Main heading */}
                <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black text-gray-900 dark:text-white mb-8 leading-[1.05] tracking-tight animate-slide-up" style={{ animationDelay: '0.1s' }}>
                    <span className="block">MS Developer</span>
                    <span className="bg-gradient-to-r from-primary via-neon to-accent bg-clip-text text-transparent animate-gradient inline-block">
                        Network
                    </span>
                </h1>

                {/* Typing tagline */}
                <div className="text-xl sm:text-2xl lg:text-3xl text-gray-500 dark:text-gray-400 mb-12 animate-slide-up font-light" style={{ animationDelay: '0.2s' }}>
                    Building the future through{' '}
                    <span className="text-primary dark:text-accent font-semibold typing-cursor">{typedText}</span>
                </div>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up" style={{ animationDelay: '0.3s' }}>
                    <a
                        href="#contact"
                        onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }); }}
                        className="group relative px-10 py-4 bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-semibold rounded-full hover:shadow-2xl hover:shadow-gray-900/20 dark:hover:shadow-white/20 hover:-translate-y-0.5 transition-all duration-300"
                    >
                        <span className="flex items-center gap-2">
                            Join the Network
                            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                            </svg>
                        </span>
                    </a>

                    <a
                        href="#projects"
                        onClick={(e) => { e.preventDefault(); document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' }); }}
                        className="group px-10 py-4 text-gray-600 dark:text-gray-300 font-semibold rounded-full hover:text-primary dark:hover:text-accent transition-all duration-300"
                    >
                        <span className="flex items-center gap-2">
                            View Projects
                            <svg className="w-4 h-4 group-hover:rotate-45 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                            </svg>
                        </span>
                    </a>
                </div>

                {/* Stats Bar */}
                <div className="mt-20 animate-slide-up" style={{ animationDelay: '0.5s' }}>
                    <div className="inline-flex items-center bg-white/60 dark:bg-white/5 backdrop-blur-sm rounded-2xl border border-gray-200/60 dark:border-gray-700/30 shadow-sm divide-x divide-gray-200/60 dark:divide-gray-700/30">
                        {[
                            { target: 20, suffix: '+', label: 'Members' },
                            { target: 15, suffix: '+', label: 'Projects' },
                            { target: 5, suffix: '+', label: 'Hackathons' },
                        ].map((stat) => (
                            <div key={stat.label} className="px-8 py-5 text-center">
                                <div className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-white">
                                    <AnimatedCounter target={stat.target} suffix={stat.suffix} />
                                </div>
                                <div className="text-xs text-gray-500 dark:text-gray-400 mt-1 font-medium uppercase tracking-wider">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Scroll indicator */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
                <div className="w-5 h-8 rounded-full border-2 border-gray-300 dark:border-gray-600 flex items-start justify-center p-1">
                    <div className="w-1 h-2 rounded-full bg-gray-400 dark:bg-gray-500 animate-pulse" />
                </div>
            </div>
        </section>
    );
}
