import { useEffect } from 'react';

const roleColors = {
    'Team Lead': 'from-amber-400 to-orange-500',
    'Frontend Developer': 'from-primary to-accent',
    'Backend Developer': 'from-emerald to-teal-500',
    'AI/ML Engineer': 'from-neon to-pink-500',
    'DevOps Engineer': 'from-cyan-400 to-blue-500',
    'UI/UX Designer': 'from-rose-400 to-pink-500',
};

export default function MemberModal({ member, onClose }) {
    if (!member) return null;

    useEffect(() => {
        const handleEsc = (e) => { if (e.key === 'Escape') onClose(); };
        document.addEventListener('keydown', handleEsc);
        document.body.style.overflow = 'hidden';
        return () => {
            document.removeEventListener('keydown', handleEsc);
            document.body.style.overflow = '';
        };
    }, [onClose]);

    const colorGradient = roleColors[member.role] || 'from-primary to-accent';

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-label={`${member.name} profile`}>
            <div className="relative w-full max-w-lg bg-white dark:bg-surface-card rounded-3xl shadow-2xl overflow-hidden modal-content" onClick={(e) => e.stopPropagation()}>
                {/* Gradient header with pattern */}
                <div className={`h-32 bg-gradient-to-r ${colorGradient} relative`}>
                    <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.1)_25%,transparent_25%,transparent_50%,rgba(255,255,255,0.1)_50%,rgba(255,255,255,0.1)_75%,transparent_75%)] bg-[length:20px_20px]" />
                    <div className="absolute inset-0 bg-black/10" />
                    <button onClick={onClose} className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white transition-all hover:scale-110" aria-label="Close modal">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                {/* Avatar */}
                <div className="flex justify-center -mt-16">
                    <div className="relative">
                        <div className={`absolute -inset-1 rounded-full bg-gradient-to-br ${colorGradient} blur-sm opacity-60`} />
                        <img src={member.image} alt={member.name} className="relative w-28 h-28 rounded-full border-4 border-white dark:border-surface-card shadow-xl object-cover" />
                        <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-emerald rounded-full border-3 border-white dark:border-surface-card flex items-center justify-center shadow-lg">
                            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                            </svg>
                        </div>
                    </div>
                </div>

                {/* Content */}
                <div className="px-8 pb-8 pt-4 text-center">
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{member.name}</h3>
                    <span className={`inline-flex items-center mt-2 px-4 py-1.5 rounded-full text-xs font-semibold bg-gradient-to-r ${colorGradient} text-white shadow-sm`}>
                        {member.role}
                    </span>

                    <p className="text-gray-600 dark:text-gray-400 mt-5 text-sm leading-relaxed">{member.bio}</p>

                    {/* Skills */}
                    <div className="mt-6">
                        <h4 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3">Skills & Expertise</h4>
                        <div className="flex flex-wrap justify-center gap-2">
                            {member.skills.map((skill) => (
                                <span key={skill} className="px-3 py-1.5 bg-primary/10 dark:bg-primary/20 text-primary dark:text-primary-light text-xs font-semibold rounded-full hover:scale-105 transition-transform cursor-default">
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Action buttons */}
                    <div className="flex items-center justify-center gap-3 mt-6 pt-6 border-t border-gray-100 dark:border-gray-700/50">
                        <button className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-primary to-accent text-white text-sm font-medium rounded-xl hover:shadow-lg hover:shadow-primary/25 hover:-translate-y-0.5 transition-all">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
                            Message
                        </button>
                        <button className="flex items-center gap-2 px-5 py-2.5 bg-gray-100 dark:bg-gray-700/50 text-gray-700 dark:text-gray-300 text-sm font-medium rounded-xl hover:bg-gray-200 dark:hover:bg-gray-600/50 transition-all">
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg>
                            GitHub
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
