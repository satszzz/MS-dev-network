import { useEffect } from 'react';

export default function ProjectModal({ project, onClose }) {
    if (!project) return null;

    useEffect(() => {
        const handleEsc = (e) => { if (e.key === 'Escape') onClose(); };
        document.addEventListener('keydown', handleEsc);
        document.body.style.overflow = 'hidden';
        return () => {
            document.removeEventListener('keydown', handleEsc);
            document.body.style.overflow = '';
        };
    }, [onClose]);

    const statusColors = {
        'live': 'bg-emerald/20 text-emerald border-emerald/30',
        'in-progress': 'bg-amber-500/20 text-amber-500 border-amber-500/30',
        'coming-soon': 'bg-neon/20 text-neon border-neon/30',
    };
    const statusLabels = {
        'live': '🟢 Live',
        'in-progress': '🟡 In Progress',
        'coming-soon': '🟣 Coming Soon',
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md modal-overlay" onClick={onClose} role="dialog" aria-modal="true">
            <div className="relative w-full max-w-2xl bg-white dark:bg-surface-card rounded-3xl shadow-2xl overflow-hidden modal-content max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
                {/* Header */}
                <div className="relative bg-gradient-to-r from-primary via-neon to-accent p-8 pb-6">
                    <div className="absolute inset-0 bg-black/20" />
                    <div className="absolute inset-0 dot-grid opacity-20" />
                    <button onClick={onClose} className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white transition-all hover:scale-110 z-10" aria-label="Close">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                    <div className="relative z-10">
                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border ${statusColors[project.status] || ''} mb-3`}>
                            {statusLabels[project.status] || project.status}
                        </span>
                        <h3 className="text-3xl font-bold text-white">{project.name}</h3>
                    </div>
                </div>

                {/* Content */}
                <div className="p-8">
                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-6">{project.longDescription || project.description}</p>

                    {/* Features */}
                    {project.features && (
                        <div className="mb-6">
                            <h4 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wider mb-3">Key Features</h4>
                            <div className="grid grid-cols-2 gap-2">
                                {project.features.map((feature) => (
                                    <div key={feature} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                                        <svg className="w-4 h-4 text-emerald shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                        </svg>
                                        {feature}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Tech Stack */}
                    <div className="mb-6">
                        <h4 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wider mb-3">Tech Stack</h4>
                        <div className="flex flex-wrap gap-2">
                            {project.technologies.map((tech) => (
                                <span key={tech} className="px-3 py-1.5 bg-primary/10 dark:bg-primary/20 text-primary dark:text-primary-light text-sm font-medium rounded-lg border border-primary/20 dark:border-primary/10">
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-3 pt-4 border-t border-gray-100 dark:border-gray-700/50">
                        <a href={project.githubLink} target="_blank" rel="noopener noreferrer" className="flex-1 flex items-center justify-center gap-2 py-3 bg-gray-900 dark:bg-white/10 text-white font-medium rounded-xl hover:bg-gray-800 dark:hover:bg-white/20 transition-all hover:-translate-y-0.5">
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg>
                            View Source
                        </a>
                        <a href={project.demoLink} target="_blank" rel="noopener noreferrer" className="flex-1 flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-primary to-accent text-white font-medium rounded-xl hover:shadow-lg hover:shadow-primary/30 transition-all hover:-translate-y-0.5">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                            Live Demo
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}
