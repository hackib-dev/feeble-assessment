'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import Image from 'next/image';

export function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: '#how-it-works', label: 'How it Works' },
    { href: '#pricing', label: 'Pricing' },
    { href: '#use-cases', label: 'Use Cases' },
    { href: '#faq', label: 'FAQ' }
  ];

  return (
    <nav className="fixed md:top-5 left-0 right-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-100 max-w-full md:max-w-2xl lg:max-w-3xl md:rounded-full mx-auto">
      <div className="max-w-full md:max-w-7xl mx-auto px-6 lg:px-6">
        <div className="flex items-center justify-between h-16">
          <Link href="/">
            <Image
              src="/logo.png"
              alt="Logo"
              width={1920}
              height={400}
              className="w-full h-auto object-cover object-bottom"
              priority
            />
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-xs font-medium text-feeble-text-tertiary hover:text-feeble-primary transition-colors relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-feeble-primary transition-all group-hover:w-full" />
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <Button className="hidden sm:inline-flex bg-feeble-primary hover:bg-feeble-primary-dark text-white rounded-full px-3  h-8 transition-all duration-300">
              Contact Sales
            </Button>

            <button
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5 text-gray-700" />
              ) : (
                <Menu className="w-5 h-5 text-gray-700" />
              )}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-100 animate-slide-down">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-gray-700 hover:text-feeble-primary transition-colors px-2 py-1"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <Button
                className="sm:hidden bg-feeble-primary hover:bg-feeble-primary-dark text-white rounded-full w-full"
                onClick={() => setMobileMenuOpen(false)}
              >
                Contact Sales
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
