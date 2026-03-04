import { useState, useEffect } from 'react';
import useScrollReveal from '../hooks/useScrollReveal';

const achievements = [
    {
        id: 1,
        icon: '🏆',
        title: '1st Place — Azure Hackathon',
        description: 'Won the Inter-College Azure Cloud Hackathon 2024 with our CloudSync Dashboard project.',
        stat: '40+ Teams',
        gradient: 'from-amber-400 to-orange-500',
    },
    {
        id: 2,
        icon: '⭐',
        title: '200+ Users on CodeCollab',
        description: 'Our collaborative code editor reached 200+ active users within the first semester of launch.',
        stat: '200+ Users',
        gradient: 'from-primary to-accent',
    },
    {
        id: 3,
        icon: '🎓',
        title: 'Summer Bootcamp Success',
        description: '50+ students completed our intensive 4-week web development bootcamp with 95% satisfaction.',
        stat: '95% Rating',
        gradient: 'from-emerald to-teal-500',
    },
    {
        id: 4,
        icon: '🌟',
        title: 'Microsoft Student Partner',
        description: 'Recognized as an official Microsoft Student Partner chapter for outstanding community contributions.',
        stat: 'Official',
        gradient: 'from-neon to-pink-500',
    },
    {
        id: 5,
        icon: '🚀',
        title: '15+ Open Source Projects',
        description: 'Published 15+ open source projects on GitHub with contributions from the developer community.',
        stat: '500+ Stars',
        gradient: 'from-cyan-400 to-blue-500',
    },
    {
        id: 6,
        icon: '📱',
        title: 'Cross-Platform Excellence',
        description: 'Successfully delivered projects spanning web, mobile, cloud, and AI/ML domains.',
        stat: '4 Domains',
        gradient: 'from-rose-400 to-red-500',
    },
];

export default function Achievements() {
    const sectionRef = useScrollReveal();
    const [activeIndex, setActiveIndex] = useState(0);

    // Auto-play carousel
    useEffect(() => {
        const interval = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % achievements.length);
        }, 4000);
        return () => clearInterval(interval);
    }, []);

    return (
        <section className="py-24 lg:py-32 bg-white dark:bg-surface-darker relative overflow-hidden">
            {/* Background */}
            <div className="absolute top-0 right-1/4 w-80 h-80 bg-primary/5 rounded-full blur-3xl -translate-y-1/2" />
            <div className="absolute bottom-0 left-1/4 w-64 h-64 bg-accent/5 rounded-full blur-3xl translate-y-1/2" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative" ref={sectionRef}>
                {/* Section Header */}
                <div className="text-center mb-16 reveal-item">
                    <div className="inline-flex items-center gap-2 bg-rose-500/10 dark:bg-rose-500/15 text-rose-500 px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-4 border border-rose-500/20 dark:border-rose-500/10">
                        Recognitions
                    </div>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mt-3">
                        Our{' '}
                        <span className="bg-gradient-to-r from-primary via-neon to-accent bg-clip-text text-transparent">Achievements</span>
                    </h2>
                    <p className="mt-4 text-lg text-gray-600 dark:text-gray-400 max-w-xl mx-auto">
                        Milestones that celebrate our team's hard work and innovation.
                    </p>
                </div>

                {/* Achievement Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {achievements.map((item, index) => (
                        <div
                            key={item.id}
                            className={`group relative bg-gray-50 dark:bg-surface-card rounded-2xl p-6 border border-gray-100 dark:border-gray-700/50 hover:shadow-2xl hover:-translate-y-3 transition-all duration-500 cursor-default overflow-hidden animate-fade-in-up ${activeIndex === index ? 'ring-2 ring-primary/30 dark:ring-accent/30 shadow-xl shadow-primary/10' : ''
                                }`}
                            style={{ animationDelay: `${index * 100}ms` }}
                            onMouseEnter={() => setActiveIndex(index)}
                        >
                            {/* Hover gradient overlay */}
                            <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-[0.04] transition-opacity duration-500`} />

                            {/* Top row */}
                            <div className="flex items-center justify-between mb-4 relative">
                                <span className="text-4xl">{item.icon}</span>
                                <span className={`px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r ${item.gradient} text-white shadow-sm`}>
                                    {item.stat}
                                </span>
                            </div>

                            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 group-hover:text-primary dark:group-hover:text-primary-light transition-colors relative">
                                {item.title}
                            </h3>
                            <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed relative">
                                {item.description}
                            </p>

                            {/* Bottom gradient line */}
                            <div className={`absolute bottom-0 left-6 right-6 h-0.5 bg-gradient-to-r ${item.gradient} rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                        </div>
                    ))}
                </div>

                {/* Carousel dots */}
                <div className="flex justify-center gap-2 mt-8">
                    {achievements.map((_, i) => (
                        <button
                            key={i}
                            onClick={() => setActiveIndex(i)}
                            className={`w-2 h-2 rounded-full transition-all duration-300 ${activeIndex === i ? 'bg-primary w-6' : 'bg-gray-300 dark:bg-gray-600 hover:bg-primary/50'
                                }`}
                            aria-label={`View achievement ${i + 1}`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
