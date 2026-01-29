'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Facebook, Twitter, Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[#1D546D] text-[#F3F4F4] pt-20 pb-8 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div>
            <h3 className="font-display text-3xl font-black text-[#F3F4F4] mb-4">
              Kingdom of Love
            </h3>
            <p className="text-[#F3F4F4]/70 leading-relaxed mb-6">
              A global movement empowering 250,000+ citizens through education, sovereignty, and the promise that no one is left behind.
            </p>
            <div className="flex gap-4">
              {[
                { icon: Facebook, href: '#' },
                { icon: Twitter, href: '#' },
                { icon: Instagram, href: '#' },
                { icon: Linkedin, href: '#' },
              ].map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  className="w-10 h-10 bg-[#5F9598]/20 rounded-full flex items-center justify-center hover:bg-[#5F9598] transition-all duration-300"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-xl font-bold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { label: 'About Us', href: '#about' },
                { label: 'Our Mission', href: '#mission' },
                { label: 'Education', href: '#education' },
                { label: 'Community', href: '#community' },
                { label: 'Contact', href: '#contact' },
              ].map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="text-[#F3F4F4]/70 hover:text-[#5F9598] transition-colors duration-300 flex items-center group"
                  >
                    <span className="w-0 h-0.5 bg-[#5F9598] group-hover:w-4 transition-all duration-300 mr-0 group-hover:mr-2" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-display text-xl font-bold mb-6">Resources</h4>
            <ul className="space-y-3">
              {[
                { label: 'Learning Center', href: '#' },
                { label: 'Success Stories', href: '#' },
                { label: 'Community Forums', href: '#' },
                { label: 'Help & Support', href: '#' },
                { label: 'Privacy Policy', href: '#' },
              ].map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="text-[#F3F4F4]/70 hover:text-[#5F9598] transition-colors duration-300 flex items-center group"
                  >
                    <span className="w-0 h-0.5 bg-[#5F9598] group-hover:w-4 transition-all duration-300 mr-0 group-hover:mr-2" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-xl font-bold mb-6">Get in Touch</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#5F9598] mt-1 flex-shrink-0" />
                <span className="text-[#F3F4F4]/70">
                  Global Headquarters<br />
                  Serving 50+ Countries
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#5F9598] mt-1 flex-shrink-0" />
                <a href="mailto:info@kingdomoflove.org" className="text-[#F3F4F4]/70 hover:text-[#5F9598] transition-colors">
                  info@kingdomoflove.org
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#5F9598] mt-1 flex-shrink-0" />
                <span className="text-[#F3F4F4]/70">
                  24/7 Support Available
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div className="border-t border-[#5F9598]/20 pt-12 mb-12">
          <div className="max-w-2xl mx-auto text-center">
            <h4 className="font-display text-2xl font-bold mb-4">Stay Connected</h4>
            <p className="text-[#F3F4F4]/70 mb-6">
              Join our newsletter for updates, stories, and educational resources
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-3 rounded-lg bg-[#F3F4F4]/10 border border-[#5F9598]/30 text-[#F3F4F4] placeholder:text-[#F3F4F4]/40 focus:outline-none focus:border-[#5F9598] transition-colors"
              />
              <motion.button
                type="submit"
                className="px-8 py-3 bg-[#5F9598] text-[#1D546D] font-semibold rounded-lg hover:bg-[#F3F4F4] transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Subscribe
              </motion.button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[#5F9598]/20 pt-8 text-center">
          <p className="text-[#F3F4F4]/60 text-sm">
            © {currentYear} Kingdom of Love International. All rights reserved.
          </p>
          <p className="text-[#5F9598] text-sm mt-2 font-mono">
            No One Left Behind
          </p>
        </div>
      </div>
    </footer>
  );
}
