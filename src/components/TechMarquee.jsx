const techStack = [
    { name: 'React', icon: '⚛️', color: '#61DAFB' },
    { name: 'Node.js', icon: '🟢', color: '#339933' },
    { name: 'Azure', icon: '☁️', color: '#0078D4' },
    { name: 'Python', icon: '🐍', color: '#3776AB' },
    { name: 'Docker', icon: '🐳', color: '#2496ED' },
    { name: 'TypeScript', icon: '🔷', color: '#3178C6' },
    { name: 'Next.js', icon: '▲', color: '#000000' },
    { name: 'MongoDB', icon: '🍃', color: '#47A248' },
    { name: 'TensorFlow', icon: '🧠', color: '#FF6F00' },
    { name: 'Tailwind CSS', icon: '🎨', color: '#06B6D4' },
    { name: 'Git', icon: '🔀', color: '#F05032' },
    { name: 'Firebase', icon: '🔥', color: '#FFCA28' },
    { name: 'GraphQL', icon: '◆', color: '#E10098' },
    { name: 'VS Code', icon: '💻', color: '#007ACC' },
    { name: 'Figma', icon: '🎯', color: '#F24E1E' },
    { name: 'Express', icon: '🚀', color: '#68A063' },
];

export default function TechMarquee() {
    // We duplicate the list so the scroll appears infinite
    const doubled = [...techStack, ...techStack];

    return (
        <section className="py-16 lg:py-20 bg-gray-50/50 dark:bg-surface-dark/50 relative overflow-hidden border-y border-gray-100 dark:border-gray-800/50">
            {/* Fade edges */}
            <div className="absolute left-0 top-0 bottom-0 w-32 z-10 bg-gradient-to-r from-gray-50 dark:from-surface-dark to-transparent pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-32 z-10 bg-gradient-to-l from-gray-50 dark:from-surface-dark to-transparent pointer-events-none" />

            {/* Section label */}
            <div className="text-center mb-10">
                <div className="inline-flex items-center gap-2 bg-primary/10 dark:bg-primary/15 text-primary dark:text-primary-light px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase border border-primary/20 dark:border-primary/10">
                    Tech We Love
                </div>
            </div>

            {/* Marquee container */}
            <div className="marquee-container relative">
                <div className="animate-marquee flex items-center gap-8 w-max">
                    {doubled.map((tech, i) => (
                        <div
                            key={`${tech.name}-${i}`}
                            className="group flex items-center gap-3 px-6 py-3.5 bg-white dark:bg-surface-card rounded-2xl border border-gray-200/80 dark:border-gray-700/50 hover:border-primary/40 dark:hover:border-accent/40 hover:shadow-lg hover:shadow-primary/10 hover:-translate-y-1 transition-all duration-300 cursor-default shrink-0"
                        >
                            <span className="text-2xl">{tech.icon}</span>
                            <span className="text-sm font-semibold text-gray-700 dark:text-gray-300 whitespace-nowrap group-hover:text-primary dark:group-hover:text-accent transition-colors">
                                {tech.name}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
