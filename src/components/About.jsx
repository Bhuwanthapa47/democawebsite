import React from 'react'
import { motion } from 'framer-motion'
import { Award, Users, Shield, Clock } from 'lucide-react'

const About = () => {
    const stats = [
        { label: 'Years of Excellence', value: '15+', icon: Clock },
        { label: 'Expert Partners', value: '5+', icon: Users },
        { label: 'Certifications', value: '10+', icon: Award },
        { label: 'Client Retention', value: '98%', icon: Shield },
    ]

    return (
        <section id="about" className="bg-white">
            <div className="section-container">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="text-sm font-bold tracking-widest text-primary uppercase mb-4 underline decoration-accent underline-offset-8">About Our Firm</h2>
                        <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 leading-tight">
                            Leading the Way in Professional <span className="text-primary italic">Accounting Services</span>
                        </h3>
                        <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                            Founded with a vision to provide world-class financial advisory, our firm has grown into a trusted partner for businesses across various industries. We believe in transparency, integrity, and proactive compliance.
                        </p>
                        <p className="text-slate-600 mb-8 leading-relaxed">
                            Our team consists of seasoned Chartered Accountants, Company Secretaries, and Financial Analysts dedicated to delivering excellence. Whether you are a startup looking for registration or a corporate needing complex audits, we've got you covered.
                        </p>

                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
                            {stats.map((stat, index) => (
                                <div key={index} className="text-center">
                                    <div className="inline-flex p-3 rounded-xl bg-slate-50 text-primary mb-3">
                                        <stat.icon size={24} />
                                    </div>
                                    <div className="text-2xl font-bold text-slate-900">{stat.value}</div>
                                    <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="relative"
                    >
                        <div className="aspect-square bg-slate-100 rounded-3xl overflow-hidden shadow-Inner flex items-center justify-center p-8">
                            <div className="text-center">
                                <div className="w-24 h-24 rounded-full bg-primary flex items-center justify-center text-white mx-auto mb-6 shadow-lg">
                                    <Award size={40} />
                                </div>
                                <h4 className="text-xl font-bold text-slate-900 mb-2 underline decoration-primary underline-offset-4">ICAI Certified Firm</h4>
                                <p className="text-slate-500 max-w-xs mx-auto">Adhering to the highest standards of professional ethics and technical excellence.</p>
                            </div>
                        </div>
                        {/* Visual Decoration */}
                        <div className="absolute -top-4 -right-4 w-32 h-32 bg-accent opacity-10 rounded-full" />
                        <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-primary opacity-10 rounded-full" />
                    </motion.div>
                </div>
            </div>
        </section>
    )
}

export default About
