import React from 'react'
import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'

const testimonials = [
    {
        name: 'Rajesh Kumar',
        role: 'CEO, TechNova Solutions',
        content: 'Professional and reliable. They handled our GST transitions seamlessly. Highly recommended for any growing business.',
        rating: 5,
    },
    {
        name: 'Priya Sharma',
        role: 'Freelance Designer',
        content: "The easiest tax filing experience I've ever had. They explained everything clearly and helped me save on taxes.",
        rating: 5,
    },
    {
        name: 'Amit Patel',
        role: 'Managing Director, Patel Exports',
        content: 'Their audit services are thorough and professional. They provide valuable insights beyond just compliance.',
        rating: 5,
    },
]

const Testimonials = () => {
    return (
        <section id="testimonials" className="bg-white py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-sm font-bold tracking-widest text-primary uppercase mb-4">Testimonials</h2>
                    <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 underline decoration-accent underline-offset-8">What Our <span className="text-primary italic">Clients Say</span></h3>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {testimonials.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="p-8 bg-slate-50 rounded-3xl relative"
                        >
                            <div className="absolute top-8 right-8 text-primary/10">
                                <Quote size={48} />
                            </div>
                            <div className="flex gap-1 mb-6">
                                {[...Array(item.rating)].map((_, i) => (
                                    <Star key={i} size={16} className="fill-accent text-accent" />
                                ))}
                            </div>
                            <p className="text-slate-700 mb-8 italic relative z-10">"{item.content}"</p>
                            <div>
                                <div className="font-bold text-slate-900">{item.name}</div>
                                <div className="text-sm text-slate-500 font-medium">{item.role}</div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-20 pt-12 border-t border-slate-100 grid grid-cols-2 md:grid-cols-4 gap-8 grayscale opacity-50">
                    {/* Client Logos Placeholder */}
                    {['Startup India', 'MSME', 'GSTN', 'ICAI'].map((client, i) => (
                        <div key={i} className="flex items-center justify-center font-bold text-2xl text-slate-400 font-serif">
                            {client}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Testimonials
