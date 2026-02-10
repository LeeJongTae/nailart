'use client'
import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { useAuth } from '@/components/providers/AuthProvider'

export function Navbar() {
    const [scrolled, setScrolled] = useState(false)
    const { user, signOut } = useAuth()

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-black/50 backdrop-blur-md border-b border-white/10' : 'bg-transparent'
                }`}
        >
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                {/* Logo Area */}
                <Link href="/" className="flex items-center gap-2 cursor-pointer group">
                    <div className="relative w-8 h-8 flex items-center justify-center">
                        <svg
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            className="text-white transition-transform duration-300 group-hover:rotate-180"
                        >
                            <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </div>
                    <span className="text-white font-bold text-xl tracking-tight">Nailart AI</span>
                </Link>

                {/* Center Links */}
                <div className="hidden md:flex items-center gap-8">
                    {['Features', 'Pricing', 'Contact'].map((item) => (
                        <a
                            key={item}
                            href={`#${item.toLowerCase()}`}
                            className="text-gray-300 hover:text-white text-sm font-medium transition-colors relative group"
                        >
                            {item}
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full" />
                        </a>
                    ))}
                </div>

                {/* Right CTA */}
                {user ? (
                    <div className="flex items-center gap-4">
                        {user.user_metadata.avatar_url && (
                            <img
                                src={user.user_metadata.avatar_url}
                                alt={user.user_metadata.full_name || "User"}
                                className="w-8 h-8 rounded-full border border-white/20"
                            />
                        )}
                        <button
                            onClick={() => signOut()}
                            className="text-sm text-gray-300 hover:text-white transition-colors"
                        >
                            Sign Out
                        </button>
                    </div>
                ) : (
                    <Link
                        href="/auth"
                        className="px-5 py-2 bg-white text-black text-sm font-bold rounded-full hover:shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:scale-105 transition-all duration-300"
                    >
                        Get Started
                    </Link>
                )}
            </div>
        </nav>
    )
}
