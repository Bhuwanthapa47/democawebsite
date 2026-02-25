import React from 'react'
import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Send, MessageSquare } from 'lucide-react'

const Contact = () => {
    return (
        <section id="contact" className="bg-slate-900 py-24 relative overflow-hidden">
            {/* Accent decoration */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/10 -skew-x-12 translate-x-1/2" />

            <div className="section-container relative z-10">
                <div className="grid lg:grid-cols-2 gap-16">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-sm font-bold tracking-widest text-accent uppercase mb-4">Contact Us</h2>
                        <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">Let's Discuss Your <span className="text-accent underline decoration-accent/30 underline-offset-8">Financial Future</span></h3>
                        <p className="text-slate-400 mb-10 text-lg leading-relaxed">
                            Have questions about GST, Tax, or Business Registration? Our experts are ready to help. Reach out to us for a personalized consultation.
                        </p>

                        <div className="space-y-6">
                            {[
                                { icon: Phone, label: 'Call Us', value: '+91 98557 38747', color: 'text-blue-400' },
                                { icon: Mail, label: 'Email Us', value: 'contact@caassociates.com', color: 'text-emerald-400' },
                                { icon: MapPin, label: 'Visit Us', value: '123, Financial District, New Delhi, India', color: 'text-rose-400' },
                            ].map((item, i) => (
                                <div key={i} className="flex items-start gap-4">
                                    <div className={`p-3 rounded-xl bg-white/5 ${item.color}`}>
                                        <item.icon size={24} />
                                    </div>
                                    <div>
                                        <div className="text-sm font-medium text-slate-500 uppercase tracking-wider">{item.label}</div>
                                        <div className="text-lg font-bold text-white">{item.value}</div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="mt-12 p-6 rounded-2xl bg-white/5 border border-white/10 inline-flex items-center gap-4">
                            <div className="h-12 w-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                                <MessageSquare size={24} />
                            </div>
                            <div>
                                <div className="text-white font-bold">Quick WhatsApp Query</div>
                                <a href="#" className="text-accent text-sm font-semibold hover:underline">Chat with an Expert Now →</a>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="bg-white p-8 md:p-10 rounded-3xl shadow-2xl"
                    >
                        <h4 className="text-2xl font-bold text-slate-900 mb-8">Schedule a <span className="text-primary italic">Free Consultation</span></h4>
                        <form className="space-y-5">
                            <div className="grid md:grid-cols-2 gap-5">
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-tight">Full Name</label>
                                    <input type="text" className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" placeholder="John Doe" />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-tight">Phone Number</label>
                                    <input type="tel" className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" placeholder="+91 00000 00000" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-tight">Service Required</label>
                                <select className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all appearance-none">
                                    <option>Income Tax Filing</option>
                                    <option>GST Compliance</option>
                                    <option>Audit & Assurance</option>
                                    <option>Company Registration</option>
                                    <option>Other Services</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-tight">Message</label>
                                <textarea rows="4" className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" placeholder="Tell us about your requirements..."></textarea>
                            </div>
                            <button type="submit" className="w-full py-4 bg-primary text-white font-bold rounded-xl hover:bg-primary-dark transition-all shadow-lg flex items-center justify-center gap-2">
                                Get Your Free Trial
                                <Send size={20} />
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}

export default Contact
