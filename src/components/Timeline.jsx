import useScrollReveal from '../hooks/useScrollReveal';
import eventsData from '../data/events';

const categoryColors = {
    milestone: { bg: 'bg-primary/10 dark:bg-primary/20', text: 'text-primary dark:text-primary-light', dot: 'bg-primary shadow-primary/40' },
    achievement: { bg: 'bg-amber-500/10', text: 'text-amber-500', dot: 'bg-amber-500 shadow-amber-500/40' },
    launch: { bg: 'bg-emerald/10', text: 'text-emerald', dot: 'bg-emerald shadow-emerald/40' },
    event: { bg: 'bg-neon/10', text: 'text-neon', dot: 'bg-neon shadow-neon/40' },
};

export default function Timeline() {
    const sectionRef = useScrollReveal();

    return (
        <section id="timeline" className="py-24 lg:py-32 bg-gray-50 dark:bg-surface-dark relative overflow-hidden">
            {/* Background */}
            <div className="absolute top-1/3 left-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl -translate-x-1/2" />
            <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-neon/5 rounded-full blur-3xl translate-x-1/2" />

            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative" ref={sectionRef}>
                {/* Section Header */}
                <div className="text-center mb-16 reveal-item">
                    <div className="inline-flex items-center gap-2 bg-amber-500/10 dark:bg-amber-500/15 text-amber-500 px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-4 border border-amber-500/20 dark:border-amber-500/10">
                        Our Journey
                    </div>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mt-3">
                        The{' '}
                        <span className="bg-gradient-to-r from-primary via-neon to-accent bg-clip-text text-transparent">Timeline</span>
                    </h2>
                    <p className="mt-4 text-lg text-gray-600 dark:text-gray-400 max-w-xl mx-auto">
                        Key milestones and achievements that have shaped our community.
                    </p>
                </div>

                {/* Timeline */}
                <div className="relative">
                    {/* Center line */}
                    <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/30 via-neon/30 to-accent/30 hidden lg:block" />
                    {/* Mobile left line */}
                    <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-primary/30 via-neon/30 to-accent/30 lg:hidden" />

                    <div className="space-y-12 lg:space-y-16">
                        {eventsData.map((event, index) => {
                            const cat = categoryColors[event.category] || categoryColors.milestone;
                            const isLeft = index % 2 === 0;

                            return (
                                <div key={event.id} className="reveal-item relative">
                                    {/* Dot on the timeline */}
                                    <div className={`absolute timeline-dot z-10 w-4 h-4 rounded-full ${cat.dot} shadow-lg
                                        left-[18px] lg:left-1/2 lg:-translate-x-1/2 top-8 ring-4 ring-gray-50 dark:ring-surface-dark`}
                                    />

                                    {/* Card — alternating sides on desktop */}
                                    <div className={`ml-14 lg:ml-0 lg:w-[calc(50%-40px)] ${isLeft ? 'lg:mr-auto lg:pr-0' : 'lg:ml-auto lg:pl-0'}`}>
                                        <div className="group bg-white dark:bg-surface-card rounded-2xl p-6 border border-gray-100 dark:border-gray-700/50 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1 transition-all duration-500">
                                            {/* Date badge */}
                                            <div className="flex items-center gap-3 mb-3">
                                                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${cat.bg} ${cat.text}`}>
                                                    {event.date}
                                                </span>
                                            </div>

                                            <div className="flex items-start gap-3">
                                                <span className="text-3xl shrink-0">{event.icon}</span>
                                                <div>
                                                    <h3 className="text-lg font-bold text-gray-900 dark:text-white group-hover:text-primary dark:group-hover:text-primary-light transition-colors">
                                                        {event.title}
                                                    </h3>
                                                    <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mt-1">
                                                        {event.description}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
