import React, { useState, useEffect } from 'react'
import { Menu, X, Phone, Briefcase } from 'lucide-react'

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false)
    const [isScrolled, setIsScrolled] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const navLinks = [
        { name: 'Home', href: '#' },
        { name: 'About', href: '#about' },
        { name: 'Services', href: '#services' },
        { name: 'Testimonials', href: '#testimonials' },
        { name: 'Contact', href: '#contact' },
    ]

    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4 text-white'}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <div className="flex items-center gap-2">
                        <div className={`p-2 rounded-lg ${isScrolled ? 'bg-primary text-white' : 'bg-white text-primary'}`}>
                            <Briefcase size={24} />
                        </div>
                        <span className={`text-xl font-bold tracking-tight ${isScrolled ? 'text-primary' : 'text-white'}`}>
                            CA Associates
                        </span>
                    </div>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center space-x-8">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className={`font-medium transition-colors hover:text-accent ${isScrolled ? 'text-slate-600' : 'text-white/90'}`}
                            >
                                {link.name}
                            </a>
                        ))}
                        <a
                            href="#contact"
                            className={`px-5 py-2.5 rounded-full font-semibold transition-all ${isScrolled
                                    ? 'bg-primary text-white hover:bg-primary-dark shadow-sm'
                                    : 'bg-white text-primary hover:bg-slate-100'
                                }`}
                        >
                            Consult Now
                        </a>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className={`${isScrolled ? 'text-primary' : 'text-white'}`}
                        >
                            {isOpen ? <X size={28} /> : <Menu size={28} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden bg-white shadow-xl absolute top-full left-0 w-full p-4 animate-in fade-in slide-in-from-top-5">
                    <div className="flex flex-col space-y-4">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className="text-slate-700 font-medium py-2 px-4 hover:bg-slate-50 rounded-lg"
                                onClick={() => setIsOpen(false)}
                            >
                                {link.name}
                            </a>
                        ))}
                        <a
                            href="#contact"
                            className="bg-primary text-white text-center py-3 rounded-lg font-bold shadow-md"
                            onClick={() => setIsOpen(false)}
                        >
                            Book Consultation
                        </a>
                    </div>
                </div>
            )}
        </nav>
    )
}

export default Navbar
