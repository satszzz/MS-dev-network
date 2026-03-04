import { useState } from 'react';
import useScrollReveal from '../hooks/useScrollReveal';

function SuccessModal({ onClose }) {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md modal-overlay" onClick={onClose}>
            <div className="bg-white dark:bg-surface-card rounded-3xl p-8 max-w-sm w-full text-center shadow-2xl modal-content" onClick={(e) => e.stopPropagation()}>
                <div className="w-20 h-20 mx-auto mb-5 rounded-full bg-emerald/10 flex items-center justify-center">
                    <svg className="w-10 h-10 text-emerald" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Message Sent!</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-6">Thank you for reaching out. We'll get back to you within 24 hours.</p>
                <button onClick={onClose} className="w-full py-3 bg-gradient-to-r from-primary to-accent text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-primary/30 transition-all hover:-translate-y-0.5">
                    Got it!
                </button>
            </div>
        </div>
    );
}

export default function Contact() {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [showSuccess, setShowSuccess] = useState(false);
    const [focusedField, setFocusedField] = useState(null);
    const sectionRef = useScrollReveal();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setShowSuccess(true);
        setFormData({ name: '', email: '', message: '' });
    };

    return (
        <section id="contact" className="py-24 lg:py-32 bg-gray-50 dark:bg-surface-dark relative overflow-hidden">
            <div className="absolute top-0 right-0 w-80 h-80 bg-primary/5 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative" ref={sectionRef}>
                <div className="text-center mb-16 reveal-item">
                    <div className="inline-flex items-center gap-2 bg-emerald/10 dark:bg-emerald/15 text-emerald px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-4 border border-emerald/20 dark:border-emerald/10">
                        Get in Touch
                    </div>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mt-3">
                        Let's{' '}
                        <span className="bg-gradient-to-r from-primary via-neon to-accent bg-clip-text text-transparent">Connect</span>
                    </h2>
                    <p className="mt-4 text-lg text-gray-600 dark:text-gray-400 max-w-xl mx-auto">Have a question or want to collaborate? We'd love to hear from you.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
                    {/* Contact Form */}
                    <div className="reveal-item bg-white dark:bg-surface-card rounded-2xl p-8 border border-gray-100 dark:border-gray-700/50 shadow-sm hover:shadow-lg transition-shadow">
                        <form onSubmit={handleSubmit} className="space-y-5">
                            {[
                                { id: 'name', label: 'Name', type: 'text', placeholder: 'Your full name' },
                                { id: 'email', label: 'Email', type: 'email', placeholder: 'you@example.com' },
                            ].map((field) => (
                                <div key={field.id} className="relative">
                                    <label htmlFor={field.id} className={`absolute left-4 transition-all duration-200 pointer-events-none ${focusedField === field.id || formData[field.id]
                                        ? '-top-2.5 text-xs font-semibold text-primary dark:text-accent bg-white dark:bg-surface-card px-1'
                                        : 'top-3.5 text-sm text-gray-400'
                                        }`}>
                                        {field.label}
                                    </label>
                                    <input
                                        id={field.id}
                                        name={field.id}
                                        type={field.type}
                                        required
                                        value={formData[field.id]}
                                        onChange={handleChange}
                                        onFocus={() => setFocusedField(field.id)}
                                        onBlur={() => setFocusedField(null)}
                                        className="w-full px-4 py-3.5 bg-transparent border-2 border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white focus:outline-none focus:border-primary dark:focus:border-accent transition-all"
                                    />
                                </div>
                            ))}
                            <div className="relative">
                                <label htmlFor="message" className={`absolute left-4 transition-all duration-200 pointer-events-none ${focusedField === 'message' || formData.message
                                    ? '-top-2.5 text-xs font-semibold text-primary dark:text-accent bg-white dark:bg-surface-card px-1'
                                    : 'top-3.5 text-sm text-gray-400'
                                    }`}>
                                    Message
                                </label>
                                <textarea
                                    id="message"
                                    name="message"
                                    rows={4}
                                    required
                                    value={formData.message}
                                    onChange={handleChange}
                                    onFocus={() => setFocusedField('message')}
                                    onBlur={() => setFocusedField(null)}
                                    className="w-full px-4 py-3.5 bg-transparent border-2 border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white focus:outline-none focus:border-primary dark:focus:border-accent transition-all resize-none"
                                />
                            </div>
                            <button type="submit" className="w-full py-3.5 bg-gradient-to-r from-primary via-neon to-accent text-white font-semibold rounded-xl shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center gap-2">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                                </svg>
                                Send Message
                            </button>
                        </form>
                    </div>

                    {/* Contact Info */}
                    <div className="reveal-item flex flex-col justify-center space-y-6">
                        {[
                            {
                                icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />,
                                title: 'Email Us',
                                detail: 'msdevnetwork@microsoft.club',
                                color: 'from-primary to-accent',
                            },
                            {
                                icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />,
                                title: 'Location',
                                detail: 'Microsoft Club, University Campus',
                                color: 'from-neon to-pink-500',
                            },
                            {
                                icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />,
                                title: 'Office Hours',
                                detail: 'Mon — Fri, 10:00 AM — 6:00 PM',
                                color: 'from-emerald to-teal-500',
                            },
                        ].map((item) => (
                            <div key={item.title} className="group flex items-start gap-4 bg-white dark:bg-surface-card rounded-2xl p-5 border border-gray-100 dark:border-gray-700/50 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center text-white shrink-0 group-hover:scale-110 transition-transform shadow-lg`}>
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">{item.icon}</svg>
                                </div>
                                <div>
                                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{item.title}</h3>
                                    <p className="text-gray-600 dark:text-gray-400 mt-0.5 text-sm">{item.detail}</p>
                                </div>
                            </div>
                        ))}

                        {/* Social Links */}
                        <div className="pt-4">
                            <h3 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wider mb-4">Follow Us</h3>
                            <div className="flex gap-3">
                                {[
                                    { name: 'GitHub', path: 'M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z', color: 'hover:bg-gray-900 hover:text-white dark:hover:bg-white dark:hover:text-black' },
                                    { name: 'LinkedIn', path: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z', color: 'hover:bg-[#0077B5] hover:text-white' },
                                    { name: 'Twitter', path: 'M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z', color: 'hover:bg-[#1DA1F2] hover:text-white' },
                                ].map((social) => (
                                    <a key={social.name} href="#" aria-label={social.name}
                                        className={`w-12 h-12 rounded-xl bg-gray-100 dark:bg-surface-card border border-gray-200 dark:border-gray-700 flex items-center justify-center text-gray-600 dark:text-gray-400 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${social.color}`}>
                                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d={social.path} /></svg>
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Success Modal */}
            {showSuccess && <SuccessModal onClose={() => setShowSuccess(false)} />}
        </section>
    );
}
