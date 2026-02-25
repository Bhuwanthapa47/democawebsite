import React from 'react'
import { Briefcase, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react'

const Footer = () => {
    const currentYear = new Date().getFullYear()

    return (
        <footer className="bg-slate-50 border-t border-slate-200 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid md:grid-cols-4 gap-12 mb-12">
                    <div className="col-span-1 md:col-span-1">
                        <div className="flex items-center gap-2 mb-6">
                            <div className="p-2 rounded-lg bg-primary text-white">
                                <Briefcase size={24} />
                            </div>
                            <span className="text-xl font-bold text-primary tracking-tight uppercase">CA Associates</span>
                        </div>
                        <p className="text-slate-500 mb-6 leading-relaxed">
                            Professional Chartered Accountancy firm dedicated to providing comprehensive financial solutions with integrity and excellence.
                        </p>
                        <div className="flex gap-4">
                            {[Facebook, Twitter, Linkedin, Instagram].map((Icon, i) => (
                                <a key={i} href="#" className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-400 hover:text-primary hover:border-primary transition-all shadow-sm">
                                    <Icon size={18} />
                                </a>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h4 className="text-slate-900 font-bold mb-6 uppercase tracking-wider text-sm">Quick Links</h4>
                        <ul className="space-y-4">
                            {['Home', 'About Us', 'Services', 'Contact Us', 'Privacy Policy'].map((link) => (
                                <li key={link}>
                                    <a href="#" className="text-slate-500 hover:text-primary transition-colors">{link}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-slate-900 font-bold mb-6 uppercase tracking-wider text-sm">Services</h4>
                        <ul className="space-y-4">
                            {['GST Compliance', 'Audit & Assurance', 'Tax Planning', 'Company Setup', 'Payroll Management'].map((service) => (
                                <li key={service}>
                                    <a href="#" className="text-slate-500 hover:text-primary transition-colors">{service}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-slate-900 font-bold mb-6 uppercase tracking-wider text-sm">Newsletter</h4>
                        <p className="text-slate-500 mb-4 text-sm leading-relaxed">Subscribe to get latest financial updates and tax reminders.</p>
                        <form className="flex gap-2">
                            <input type="email" placeholder="Email Address" className="flex-1 px-4 py-2 bg-white border border-slate-200 rounded-lg focus:ring-1 focus:ring-primary outline-none text-sm" />
                            <button className="px-4 py-2 bg-primary text-white rounded-lg font-bold text-sm hover:bg-primary-dark transition-all">Join</button>
                        </form>
                    </div>
                </div>

                <div className="pt-8 border-t border-slate-200 text-center">
                    <p className="text-slate-400 text-sm italic font-medium">
                        © {currentYear} caassociates. All rights reserved. Registered with Institute of Chartered Accountants of India (ICAI).
                    </p>
                </div>
            </div>
        </footer>
    )
}

export default Footer
