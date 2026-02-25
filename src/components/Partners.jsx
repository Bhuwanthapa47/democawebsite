import React from 'react'
import { motion } from 'framer-motion'
import { Linkedin, Mail } from 'lucide-react'

const partners = [
    {
        name: 'CA Rajesh Sharma',
        role: 'Managing Partner',
        experience: '20+ Years',
        specialization: 'Taxation & Audit',
        image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400',
    },
    {
        name: 'CA Meera Iyer',
        role: 'Senior Partner',
        experience: '15+ Years',
        specialization: 'Corporate Laws & GST',
        image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400',
    },
    {
        name: 'CS Alok Verma',
        role: 'Compliance Head',
        experience: '12+ Years',
        specialization: 'Company Secretary & IBC',
        image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400',
    },
]

const Partners = () => {
    return (
        <section id="partners" className="bg-slate-50 py-24">
            <div className="section-container">
                <div className="text-center mb-16">
                    <h2 className="text-sm font-bold tracking-widest text-primary uppercase mb-4">Our Leadership</h2>
                    <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 underline decoration-accent underline-offset-8">Meet Our <span className="text-primary italic">Expert Partners</span></h3>
                    <p className="text-slate-600 max-w-2xl mx-auto">
                        Our firm is led by visionary professionals with decades of collective experience in financial and legal consulting.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {partners.map((partner, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white rounded-3xl overflow-hidden shadow-lg border border-slate-100 group"
                        >
                            <div className="aspect-[4/5] overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-500">
                                <img src={partner.image} alt={partner.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                            </div>
                            <div className="p-8 text-center">
                                <h4 className="text-xl font-bold text-slate-900 mb-1">{partner.name}</h4>
                                <p className="text-primary font-semibold text-sm mb-4">{partner.role}</p>
                                <div className="space-y-2 mb-6">
                                    <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">Specialization</div>
                                    <div className="text-sm font-medium text-slate-700">{partner.specialization}</div>
                                </div>
                                <div className="flex justify-center gap-4">
                                    <a href="#" className="p-2 rounded-full bg-slate-50 text-slate-400 hover:text-primary transition-colors">
                                        <Linkedin size={20} />
                                    </a>
                                    <a href="#" className="p-2 rounded-full bg-slate-50 text-slate-400 hover:text-primary transition-colors">
                                        <Mail size={20} />
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Partners
