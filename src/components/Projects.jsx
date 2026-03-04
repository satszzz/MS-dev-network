import { useState } from 'react';
import useScrollReveal from '../hooks/useScrollReveal';
import projectsData from '../data/projects';
import ProjectModal from './ProjectModal';

const statusConfig = {
    'live': { label: 'Live', dot: 'bg-emerald', bg: 'bg-emerald/10 text-emerald', glow: 'shadow-emerald/20' },
    'in-progress': { label: 'In Progress', dot: 'bg-amber-500', bg: 'bg-amber-500/10 text-amber-500', glow: 'shadow-amber-500/20' },
    'coming-soon': { label: 'Coming Soon', dot: 'bg-neon', bg: 'bg-neon/10 text-neon', glow: 'shadow-neon/20' },
};

const previewGradients = [
    'from-primary via-indigo-400 to-accent',
    'from-neon via-purple-400 to-pink-500',
    'from-emerald via-teal-400 to-cyan-500',
    'from-amber-400 via-orange-400 to-red-500',
    'from-cyan-400 via-blue-400 to-indigo-500',
    'from-rose-400 via-pink-400 to-fuchsia-500',
];

const projectIcons = ['☁️', '💻', '🎨', '🤖', '📱', '📚'];

export default function Projects() {
    const [selectedProject, setSelectedProject] = useState(null);
    const sectionRef = useScrollReveal();

    return (
        <section id="projects" className="py-24 lg:py-32 bg-white dark:bg-surface-darker relative overflow-hidden">
            <div className="absolute top-0 left-1/2 w-96 h-96 bg-neon/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 right-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative" ref={sectionRef}>
                <div className="text-center mb-16 reveal-item">
                    <div className="inline-flex items-center gap-2 bg-accent/10 dark:bg-accent/15 text-accent dark:text-accent-light px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-4 border border-accent/20 dark:border-accent/10">
                        Portfolio
                    </div>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mt-3">
                        Our{' '}
                        <span className="bg-gradient-to-r from-primary via-neon to-accent bg-clip-text text-transparent">Projects</span>
                    </h2>
                    <p className="mt-4 text-lg text-gray-600 dark:text-gray-400 max-w-xl mx-auto">
                        Real-world applications showcasing modern web technologies and innovative solutions.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                    {projectsData.map((project, index) => {
                        const status = statusConfig[project.status] || statusConfig['live'];
                        const gradient = previewGradients[index % previewGradients.length];
                        const icon = projectIcons[index % projectIcons.length];
                        return (
                            <div
                                key={project.id}
                                onClick={() => setSelectedProject(project)}
                                className="reveal-item group cursor-pointer bg-gray-50 dark:bg-surface-card rounded-2xl border border-gray-100 dark:border-gray-700/50 overflow-hidden hover:shadow-2xl hover:shadow-primary/10 dark:hover:shadow-primary/5 hover:-translate-y-3 transition-all duration-500 relative"
                            >
                                {/* Preview image area */}
                                <div className={`relative h-40 bg-gradient-to-br ${gradient} overflow-hidden`}>
                                    {/* Pattern overlay */}
                                    <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.1)_25%,transparent_25%,transparent_50%,rgba(255,255,255,0.1)_50%,rgba(255,255,255,0.1)_75%,transparent_75%)] bg-[length:30px_30px]" />
                                    <div className="absolute inset-0 bg-black/10" />
                                    {/* Large icon */}
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <span className="text-6xl opacity-80 group-hover:scale-125 group-hover:rotate-6 transition-all duration-500">{icon}</span>
                                    </div>
                                    {/* Status badge */}
                                    <span className={`absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-white/20 backdrop-blur-sm text-white border border-white/20`}>
                                        <span className={`w-1.5 h-1.5 rounded-full ${status.dot}`} />
                                        {status.label}
                                    </span>
                                </div>

                                <div className="p-6">
                                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-primary dark:group-hover:text-primary-light transition-colors">{project.name}</h3>
                                    <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-4">{project.description}</p>

                                    {/* Tech tags */}
                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {project.technologies.map((tech) => (
                                            <span key={tech} className="px-2.5 py-1 bg-white dark:bg-surface-darker text-gray-700 dark:text-gray-300 text-xs font-medium rounded-lg border border-gray-200 dark:border-gray-600/50">
                                                {tech}
                                            </span>
                                        ))}
                                    </div>

                                    {/* Actions */}
                                    <div className="flex gap-3">
                                        <a href={project.githubLink} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()} className="flex items-center gap-2 px-4 py-2 bg-gray-900 dark:bg-white/10 text-white text-sm font-medium rounded-xl hover:bg-gray-800 dark:hover:bg-white/20 transition-all hover:-translate-y-0.5">
                                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg>
                                            GitHub
                                        </a>
                                        <button onClick={(e) => { e.stopPropagation(); setSelectedProject(project); }} className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-primary to-accent text-white text-sm font-medium rounded-xl hover:shadow-lg hover:shadow-primary/30 transition-all hover:-translate-y-0.5">
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                                            Details
                                        </button>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Project Modal */}
            {selectedProject && (
                <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
            )}
        </section>
    );
}
