import { useState } from 'react';
import useScrollReveal from '../hooks/useScrollReveal';
import teamMembers from '../data/teamMembers';
import MemberModal from './MemberModal';

const roleColors = {
    'Team Lead': 'from-amber-400 to-orange-500',
    'Frontend Developer': 'from-primary to-accent',
    'Backend Developer': 'from-emerald to-teal-500',
    'AI/ML Engineer': 'from-neon to-pink-500',
    'DevOps Engineer': 'from-cyan-400 to-blue-500',
    'UI/UX Designer': 'from-rose-400 to-pink-500',
};

const filterCategories = ['All', 'Dev', 'Design', 'DevOps', 'AI/ML'];

function SkeletonCard() {
    return (
        <div className="bg-white dark:bg-surface-card rounded-2xl p-6 border border-gray-100 dark:border-gray-700/50">
            <div className="flex flex-col items-center">
                <div className="skeleton w-24 h-24 rounded-full mb-4" />
                <div className="skeleton w-32 h-5 mb-2" />
                <div className="skeleton w-24 h-4 mb-4" />
                <div className="flex gap-2">
                    <div className="skeleton w-16 h-6 rounded-full" />
                    <div className="skeleton w-16 h-6 rounded-full" />
                    <div className="skeleton w-16 h-6 rounded-full" />
                </div>
            </div>
        </div>
    );
}

function getCategoryForRole(role) {
    if (role.includes('Design') || role.includes('UI')) return 'Design';
    if (role.includes('DevOps')) return 'DevOps';
    if (role.includes('AI') || role.includes('ML')) return 'AI/ML';
    return 'Dev';
}

export default function Team() {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedMember, setSelectedMember] = useState(null);
    const [activeFilter, setActiveFilter] = useState('All');
    const sectionRef = useScrollReveal({}, [activeFilter, searchQuery]);

    const filteredMembers = teamMembers.filter((member) => {
        const query = searchQuery.toLowerCase();
        const matchesSearch = member.name.toLowerCase().includes(query) ||
            member.role.toLowerCase().includes(query) ||
            member.skills.some((skill) => skill.toLowerCase().includes(query));
        const matchesFilter = activeFilter === 'All' || getCategoryForRole(member.role) === activeFilter;
        return matchesSearch && matchesFilter;
    });

    return (
        <section id="team" className="py-24 lg:py-32 bg-gray-50 dark:bg-surface-dark relative overflow-hidden">
            {/* Background */}
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-neon/5 dark:bg-neon/3 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 dark:bg-accent/3 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative" ref={sectionRef}>
                {/* Section Header */}
                <div className="text-center mb-12 reveal-item">
                    <div className="inline-flex items-center gap-2 bg-neon/10 dark:bg-neon/15 text-neon dark:text-neon-light px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-4 border border-neon/20 dark:border-neon/10">
                        Our People
                    </div>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mt-3">
                        Meet the{' '}
                        <span className="bg-gradient-to-r from-primary via-neon to-accent bg-clip-text text-transparent">Team</span>
                    </h2>
                    <p className="mt-4 text-lg text-gray-600 dark:text-gray-400 max-w-xl mx-auto">
                        Talented developers, designers, and engineers driving innovation forward.
                    </p>
                </div>

                {/* Filters + Search */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10 max-w-3xl mx-auto">
                    {/* Category Filters */}
                    <div className="flex items-center gap-2 flex-wrap justify-center">
                        {filterCategories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActiveFilter(cat)}
                                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${activeFilter === cat
                                    ? 'bg-gradient-to-r from-primary to-accent text-white shadow-lg shadow-primary/25'
                                    : 'bg-white dark:bg-surface-card text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-gray-700 hover:border-primary dark:hover:border-accent hover:text-primary dark:hover:text-accent'
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    {/* Search */}
                    <div className="relative w-full sm:w-64">
                        <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                        <input
                            id="team-search"
                            type="text"
                            placeholder="Search members..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-10 pr-4 py-2.5 bg-white dark:bg-surface-card border border-gray-200 dark:border-gray-700 rounded-xl text-sm text-gray-900 dark:text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/30 dark:focus:ring-accent/30 focus:border-primary dark:focus:border-accent transition-all"
                        />
                        {searchQuery && (
                            <button
                                onClick={() => setSearchQuery('')}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors"
                                aria-label="Clear search"
                            >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        )}
                    </div>
                </div>

                {searchQuery && (
                    <p className="text-sm text-gray-500 dark:text-gray-400 text-center mb-6">
                        {filteredMembers.length} {filteredMembers.length === 1 ? 'member' : 'members'} found
                    </p>
                )}

                {/* Team Grid */}
                {filteredMembers.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                        {filteredMembers.map((member, index) => {
                            const colorGradient = roleColors[member.role] || 'from-primary to-accent';
                            return (
                                <div
                                    key={member.id}
                                    onClick={() => setSelectedMember(member)}
                                    className="reveal-item group cursor-pointer bg-white dark:bg-surface-card rounded-2xl p-6 border border-gray-100 dark:border-gray-700/50 hover:shadow-2xl hover:shadow-primary/10 dark:hover:shadow-primary/5 hover:-translate-y-3 transition-all duration-500 relative overflow-hidden"
                                >
                                    {/* Hover gradient overlay */}
                                    <div className={`absolute inset-0 bg-gradient-to-br ${colorGradient} opacity-0 group-hover:opacity-[0.03] transition-opacity duration-500`} />

                                    <div className="flex flex-col items-center text-center relative">
                                        {/* Avatar with glowing ring */}
                                        <div className="relative mb-5">
                                            <div className={`absolute -inset-1 rounded-full bg-gradient-to-br ${colorGradient} opacity-0 group-hover:opacity-60 blur-md transition-all duration-500`} />
                                            <img
                                                src={member.image}
                                                alt={member.name}
                                                className="relative w-24 h-24 rounded-full shadow-lg object-cover ring-3 ring-white dark:ring-surface-card"
                                            />
                                            <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-emerald rounded-full border-2 border-white dark:border-surface-card flex items-center justify-center">
                                                <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                                </svg>
                                            </div>
                                        </div>

                                        {/* Info */}
                                        <h3 className="text-lg font-bold text-gray-900 dark:text-white group-hover:text-primary dark:group-hover:text-primary-light transition-colors">
                                            {member.name}
                                        </h3>
                                        <span className={`inline-flex items-center gap-1 mt-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r ${colorGradient} text-white shadow-sm`}>
                                            {member.role}
                                        </span>

                                        {/* Skills */}
                                        <div className="flex flex-wrap justify-center gap-1.5 mt-4">
                                            {member.skills.slice(0, 3).map((skill) => (
                                                <span key={skill} className="px-2.5 py-1 bg-gray-100 dark:bg-gray-700/50 text-gray-600 dark:text-gray-300 text-xs font-medium rounded-full">
                                                    {skill}
                                                </span>
                                            ))}
                                            {member.skills.length > 3 && (
                                                <span className="px-2.5 py-1 bg-primary/10 dark:bg-primary/20 text-primary dark:text-accent text-xs font-medium rounded-full">
                                                    +{member.skills.length - 3}
                                                </span>
                                            )}
                                        </div>

                                        {/* View profile */}
                                        <span className="mt-4 text-xs text-gray-400 group-hover:text-primary dark:group-hover:text-accent transition-colors flex items-center gap-1">
                                            View profile
                                            <svg className="w-3 h-3 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                            </svg>
                                        </span>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                ) : (
                    <div className="text-center py-16 animate-fade-in-up">
                        <div className="text-6xl mb-4">🔍</div>
                        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">No members found</h3>
                        <p className="text-gray-500 dark:text-gray-400 mb-4">Try a different search or filter</p>
                        <button
                            onClick={() => { setSearchQuery(''); setActiveFilter('All'); }}
                            className="px-5 py-2 bg-primary/10 dark:bg-primary/20 text-primary dark:text-accent text-sm font-medium rounded-full hover:bg-primary/20 dark:hover:bg-primary/30 transition-colors"
                        >
                            Clear filters
                        </button>
                    </div>
                )}
            </div>

            {/* Member Modal */}
            {selectedMember && (
                <MemberModal member={selectedMember} onClose={() => setSelectedMember(null)} />
            )}
        </section>
    );
}
