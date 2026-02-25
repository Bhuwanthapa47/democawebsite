import React from 'react'
import { motion } from 'framer-motion'
import { CheckCircle, PhoneCall, ArrowRight } from 'lucide-react'

const Hero = () => {
    return (
        <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-slate-900">
            {/* Background patterns */}
            <div className="absolute inset-0 z-0 opacity-20">
                <div className="absolute top-0 -left-4 w-72 h-72 bg-primary rounded-full filter blur-[100px]" />
                <div className="absolute bottom-0 -right-4 w-72 h-72 bg-accent rounded-full filter blur-[100px]" />
            </div>

            <div className="section-container relative z-10 grid lg:grid-cols-2 gap-12 items-center">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-accent text-sm font-medium border border-white/10 mb-6 focus:ring-2 focus:ring-accent">
                        <span className="flex h-2 w-2 rounded-full bg-accent animate-pulse" />
                        Empowering Your Financial Growth
                    </div>

                    <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
                        Comprehensive <span className="text-accent">Financial Solutions</span> for Your Business
                    </h1>

                    <p className="text-lg text-slate-300 mb-8 max-w-xl">
                        Trusted Chartered Accountants providing GST, Audit, Tax Planning, and Business Consultancy to help you navigate financial complexities with ease.
                    </p>

                    <div className="flex flex-wrap gap-4">
                        <a
                            href="#contact"
                            className="flex items-center gap-2 px-8 py-4 bg-accent text-slate-900 font-bold rounded-xl hover:bg-accent-light transition-all shadow-lg shadow-accent/20"
                        >
                            Book Free Consultation
                            <ArrowRight size={20} />
                        </a>
                        <a
                            href="#services"
                            className="flex items-center gap-2 px-8 py-4 bg-white/5 text-white font-bold rounded-xl hover:bg-white/10 transition-all border border-white/20"
                        >
                            Our Services
                        </a>
                    </div>

                    <div className="mt-10 grid grid-cols-2 gap-4">
                        {[
                            "15+ Years Experience",
                            "500+ Clients Served",
                            "100% Compliance",
                            "Expert Advisory"
                        ].map((item, i) => (
                            <div key={i} className="flex items-center gap-2 text-slate-400">
                                <CheckCircle className="text-accent" size={18} />
                                <span className="text-sm font-medium">{item}</span>
                            </div>
                        ))}
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="relative hidden lg:block"
                >
                    <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-white/10">
                        {/* Use generating image for firm representation */}
                        <div className="aspect-[4/3] bg-slate-800 flex items-center justify-center">
                            <div className="text-center p-8">
                                <div className="inline-block p-4 rounded-2xl bg-accent/20 text-accent mb-4">
                                    <Briefcase size={48} />
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-2 underline decoration-accent decoration-2 underline-offset-4">PROFESSIONAL EXCELLENCE</h3>
                                <p className="text-slate-400">Chartered Accountancy Services You Can Trust</p>
                            </div>
                        </div>
                    </div>

                    {/* Floating trust badge */}
                    <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-3 border border-slate-100 italic">
                        <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                            <PhoneCall size={24} />
                        </div>
                        <div>
                            <p className="text-xs text-slate-500 font-medium">Talk to Expert</p>
                            <p className="text-sm font-bold text-slate-900">+91 999 999 9999</p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}

const Briefcase = ({ size }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect width="20" height="14" x="2" y="7" rx="2" ry="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
)

export default Hero
