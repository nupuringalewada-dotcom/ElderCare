import { Link } from 'react-router-dom';
import { Heart, Phone, Mail, MapPin } from 'lucide-react';

const quickLinks = [
  { path: '/', label: 'Home' },
  { path: '/services', label: 'Services' },
  { path: '/volunteers', label: 'Volunteers' },
  { path: '/contact', label: 'Contact' },
];

const services = [
  'Emergency SOS',
  'Medicine Delivery',
  'Daily Assistance',
  'Doctor Consultation',
];

export default function Footer() {
  return (
    <footer className="bg-[#1E3A5F] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <Heart className="w-8 h-8 text-[#F97316] fill-[#F97316]" />
              <span className="text-xl font-bold font-['Poppins']">
                ElderCare <span className="text-[#F97316]">Connect</span>
              </span>
            </Link>
            <p className="text-gray-300 text-sm mb-6">
              Caring Assistance Tailored for Seniors. We&apos;re here to assist seniors and families with care, support, and guidance.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-gray-300 hover:text-[#F97316] transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Our Services</h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <Link
                    to="/services"
                    className="text-gray-300 hover:text-[#F97316] transition-colors duration-200"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#F97316] mt-0.5" />
                <div>
                  <p className="text-sm text-gray-400">Emergency Hotline</p>
                  <p className="text-white font-medium">+1 (800) 123-4567</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#F97316] mt-0.5" />
                <div>
                  <p className="text-sm text-gray-400">Email</p>
                  <p className="text-white font-medium">support@eldercareconnect.com</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#F97316] mt-0.5" />
                <div>
                  <p className="text-sm text-gray-400">Office</p>
                  <p className="text-white font-medium">123 Main Street, Anytown</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-gray-700">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm text-center md:text-left">
              © 2024 ElderCare Connect. All rights reserved.
            </p>
            <p className="text-gray-500 text-sm">
              Developed by <span className="text-[#F97316]">Nupur Ingale, Anjali Mare & Payal Choudhary</span>
            </p>
            <p className="text-gray-500 text-xs">
              St John College of Engineering and Management
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
