import { useState, useEffect } from 'react';

export default function Navbar({ darkMode, setDarkMode }) {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('home');

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);

            // Detect active section
            const sections = ['home', 'about', 'team', 'projects', 'contact'];
            for (let i = sections.length - 1; i >= 0; i--) {
                const el = document.getElementById(sections[i]);
                if (el && el.getBoundingClientRect().top <= 150) {
                    setActiveSection(sections[i]);
                    break;
                }
            }
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', href: '#home' },
        { name: 'About', href: '#about' },
        { name: 'Team', href: '#team' },
        { name: 'Projects', href: '#projects' },
        { name: 'Contact', href: '#contact' },
    ];

    const handleNavClick = (e, href) => {
        e.preventDefault();
        setMobileMenuOpen(false);
        document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <nav
            id="navbar"
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled
                ? 'bg-white/70 dark:bg-surface-darker/70 backdrop-blur-2xl shadow-lg shadow-black/5 dark:shadow-black/20 border-b border-gray-200/50 dark:border-gray-700/30'
                : 'bg-transparent'
                }`}
        >
            <div className="mx-auto px-6 sm:px-10 lg:px-16">
                <div className="relative flex items-center justify-between h-16 lg:h-20">
                    {/* Logo — left */}
                    <a href="#home" onClick={(e) => handleNavClick(e, '#home')} className="flex items-center gap-3 group">
                        <div className="relative">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary via-neon to-accent flex items-center justify-center shadow-lg shadow-primary/25 group-hover:shadow-primary/50 transition-all duration-300 group-hover:scale-105">
                                <span className="text-white font-black text-lg">M</span>
                            </div>
                            <div className="absolute -inset-1 rounded-xl bg-gradient-to-br from-primary to-accent opacity-0 group-hover:opacity-20 blur-lg transition-opacity duration-300" />
                        </div>
                        <span className="text-lg font-bold text-gray-900 dark:text-white hidden sm:block">
                            MS Dev<span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Network</span>
                        </span>
                    </a>

                    {/* Desktop Nav — absolute center */}
                    <div className="hidden md:flex items-center gap-1 absolute left-1/2 -translate-x-1/2">
                        {navLinks.map((link) => {
                            const sectionId = link.href.replace('#', '');
                            const isActive = activeSection === sectionId;
                            return (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    onClick={(e) => handleNavClick(e, link.href)}
                                    className={`relative px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200
                                        ${isActive
                                            ? 'text-primary dark:text-accent'
                                            : 'text-gray-600 dark:text-gray-400 hover:text-primary dark:hover:text-accent hover:bg-primary/5 dark:hover:bg-accent/5'
                                        }`}
                                >
                                    {link.name}
                                    {isActive && (
                                        <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-0.5 rounded-full bg-gradient-to-r from-primary to-accent" />
                                    )}
                                </a>
                            );
                        })}
                    </div>

                    {/* Right side: Dark mode + Mobile */}
                    <div className="flex items-center gap-3">
                        {/* Dark Mode Toggle */}
                        <button
                            id="dark-mode-toggle"
                            onClick={() => setDarkMode(!darkMode)}
                            className="relative w-14 h-8 rounded-full bg-gray-200 dark:bg-slate-700 transition-all duration-500 focus:outline-none focus:ring-2 focus:ring-primary/50 overflow-hidden"
                            aria-label="Toggle dark mode"
                        >
                            {/* Stars background (dark mode) */}
                            <div className={`absolute inset-0 transition-opacity duration-500 ${darkMode ? 'opacity-100' : 'opacity-0'}`}>
                                <div className="absolute top-1.5 left-2 w-0.5 h-0.5 rounded-full bg-white/60" />
                                <div className="absolute top-3 left-4 w-1 h-1 rounded-full bg-white/40" />
                                <div className="absolute top-1 left-6 w-0.5 h-0.5 rounded-full bg-white/50" />
                            </div>
                            <div
                                className={`absolute top-1 w-6 h-6 rounded-full transition-all duration-500 flex items-center justify-center text-xs ${darkMode
                                    ? 'left-7 bg-gradient-to-br from-indigo-400 to-purple-500 shadow-lg shadow-purple-500/50 rotate-[360deg]'
                                    : 'left-1 bg-gradient-to-br from-amber-300 to-orange-400 shadow-lg shadow-amber-400/50 rotate-0'
                                    }`}
                            >
                                {darkMode ? '🌙' : '☀️'}
                            </div>
                        </button>

                        {/* Mobile Menu Button */}
                        <button
                            id="mobile-menu-toggle"
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="md:hidden w-10 h-10 rounded-xl flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors"
                            aria-label="Toggle mobile menu"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                {mobileMenuOpen ? (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                ) : (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                )}
                            </svg>
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Panel */}
            <div className={`md:hidden transition-all duration-300 overflow-hidden ${mobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                <div className="bg-white/95 dark:bg-surface-darker/95 backdrop-blur-2xl border-t border-gray-200/50 dark:border-gray-700/30 px-4 py-3 space-y-1">
                    {navLinks.map((link) => {
                        const sectionId = link.href.replace('#', '');
                        const isActive = activeSection === sectionId;
                        return (
                            <a
                                key={link.name}
                                href={link.href}
                                onClick={(e) => handleNavClick(e, link.href)}
                                className={`block px-4 py-3 rounded-xl font-medium transition-all duration-200 ${isActive
                                    ? 'bg-primary/10 dark:bg-accent/10 text-primary dark:text-accent'
                                    : 'text-gray-700 dark:text-gray-300 hover:bg-primary/5 dark:hover:bg-accent/5 hover:text-primary dark:hover:text-accent'
                                    }`}
                            >
                                {link.name}
                            </a>
                        );
                    })}
                </div>
            </div>
        </nav>
    );
}
