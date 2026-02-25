import React from 'react'
import { motion } from 'framer-motion'
import { FileText, BarChart3, Building2, UserCheck, Calculator, Landmark } from 'lucide-react'

const services = [
    {
        title: 'Income Tax',
        description: 'Expert tax planning and hassle-free return filing for individuals and corporates.',
        icon: FileText,
    },
    {
        title: 'GST Compliance',
        description: 'End-to-end GST registration, returns, and advisory services.',
        icon: BarChart3,
    },
    {
        title: 'Audit & Assurance',
        description: 'Statutory, internal, and tax audits with strict adherence to ICAI standards.',
        icon: Landmark,
    },
    {
        title: 'Company Registration',
        description: 'Seamless business setup, ROC compliance, and MCA filings.',
        icon: Building2,
    },
    {
        title: 'Payroll & TDS',
        description: 'Comprehensive payroll management and timely TDS compliance.',
        icon: Calculator,
    },
    {
        title: 'Financial Advisory',
        description: 'Strategic consultancy for business growth and investment planning.',
        icon: UserCheck,
    },
]

const Services = () => {
    return (
        <section id="services" className="bg-slate-50 py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-sm font-bold tracking-widest text-primary uppercase mb-4"
                    >
                        Our Services
                    </motion.h2>
                    <motion.h3
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 font-mono uppercase"
                    >
                        Tailored <span className="text-primary italic">Financial Solutions</span>
                    </motion.h3>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-slate-600 max-w-2xl mx-auto"
                    >
                        We provide a wide range of professional services to help you manage your financial and compliance needs efficiently.
                    </motion.p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group p-8 bg-white rounded-2xl border border-slate-100 hover:border-primary/20 hover:shadow-xl transition-all duration-300"
                        >
                            <div className="w-14 h-14 rounded-xl bg-slate-50 text-primary flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                                <service.icon size={28} />
                            </div>
                            <h4 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-primary transition-colors underline decoration-primary/30 decoration-1 underline-offset-4">{service.title}</h4>
                            <p className="text-slate-600 mb-6 leading-relaxed">
                                {service.description}
                            </p>
                            <a href="#contact" className="inline-flex items-center gap-2 text-sm font-bold text-primary group-hover:gap-3 transition-all">
                                Learn More <span className="text-lg">→</span>
                            </a>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Services
