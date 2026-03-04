import useScrollReveal from '../hooks/useScrollReveal';

export default function About() {
    const sectionRef = useScrollReveal();
    const features = [
        {
            icon: (
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
            ),
            title: 'Innovation First',
            description: 'Pushing boundaries with cutting-edge technologies, exploring new paradigms in web development and cloud computing.',
            gradient: 'from-amber-400 to-orange-500',
            glow: 'group-hover:shadow-amber-500/20',
            badge: '01',
        },
        {
            icon: (
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                </svg>
            ),
            title: 'Full-Stack Mastery',
            description: 'Mastering modern frameworks like React, Next.js, and full-stack development with hands-on project experience.',
            gradient: 'from-primary to-accent',
            glow: 'group-hover:shadow-primary/20',
            badge: '02',
        },
        {
            icon: (
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
            ),
            title: 'Hackathons & Events',
            description: 'Regular hackathons, coding competitions, and tech talks to sharpen skills and foster team collaboration.',
            gradient: 'from-neon to-pink-500',
            glow: 'group-hover:shadow-purple-500/20',
            badge: '03',
        },
        {
            icon: (
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
            ),
            title: 'Modern Tech Stack',
            description: 'React, Azure Cloud, AI/ML, Docker — working with the same tools used by top tech companies worldwide.',
            gradient: 'from-emerald to-teal-500',
            glow: 'group-hover:shadow-emerald/20',
            badge: '04',
        },
    ];

    return (
        <section id="about" className="py-24 lg:py-32 bg-white dark:bg-surface-darker relative overflow-hidden">
            {/* Background decorations */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 dark:bg-primary/3 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-72 h-72 bg-accent/5 dark:bg-accent/3 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative" ref={sectionRef}>
                {/* Section Header */}
                <div className="text-center mb-16 lg:mb-20 reveal-item">
                    <div className="inline-flex items-center gap-2 bg-primary/10 dark:bg-primary/15 text-primary dark:text-primary-light px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-4 border border-primary/20 dark:border-primary/10">
                        Our Mission
                    </div>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mt-3">
                        Building the Future,{' '}
                        <span className="bg-gradient-to-r from-primary via-neon to-accent bg-clip-text text-transparent">Together</span>
                    </h2>
                    <p className="mt-5 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
                        The MS Developer Network empowers students to become industry-ready developers through real-world projects, peer learning, and cutting-edge technology exploration.
                    </p>
                </div>

                {/* Feature Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className={`reveal-item group relative bg-gray-50 dark:bg-surface-card rounded-2xl p-6 lg:p-8 hover:-translate-y-3 transition-all duration-500 border border-gray-100 dark:border-gray-700/50 hover:shadow-2xl ${feature.glow} card-3d`}
                        >
                            {/* Badge number */}
                            <span className="absolute top-4 right-4 text-6xl font-black text-gray-100 dark:text-gray-800/50 select-none leading-none">
                                {feature.badge}
                            </span>

                            {/* Icon */}
                            <div className={`relative w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center text-white mb-5 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg`}>
                                {feature.icon}
                                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-40 blur-xl transition-opacity duration-500`} />
                            </div>

                            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 relative">{feature.title}</h3>
                            <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed relative">{feature.description}</p>

                            {/* Bottom gradient line */}
                            <div className={`absolute bottom-0 left-6 right-6 h-0.5 bg-gradient-to-r ${feature.gradient} rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
