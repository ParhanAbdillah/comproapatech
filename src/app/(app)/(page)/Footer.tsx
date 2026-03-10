import { Logo } from './Logo';
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram, ExternalLink } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 border-t border-slate-900/50 pt-16 pb-8 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-1/4 w-64 h-64 bg-purple-600/5 blur-[120px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-16">
          
          {/* Company info - Spans 4 columns on large screens */}
          <div className="lg:col-span-4">
            <Logo className="mb-6 h-8 w-auto" />
            <p className="text-gray-400 text-base leading-relaxed max-w-sm mb-6">
              Building powerful websites for modern businesses. We transform ideas into digital experiences that drive growth and engagement.
            </p>
            <div className="flex gap-3">
              {[
                { Icon: Facebook, href: "#" },
                { Icon: Twitter, href: "#" },
                { Icon: Linkedin, href: "#" },
                { Icon: Instagram, href: "#" }
              ].map((social, index) => (
                <a 
                  key={index}
                  href={social.href} 
                  className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-gray-400 hover:text-white hover:border-purple-500/50 hover:bg-purple-500/10 transition-all duration-300 group"
                >
                  <social.Icon className="w-5 h-5 group-hover:scale-110 transition-transform" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links - Spans 2 columns */}
          <div className="lg:col-span-2">
            <h3 className="text-white font-semibold text-lg mb-6">Explore</h3>
            <ul className="space-y-4">
              {['Services', 'Portfolio', 'Process', 'Testimonials'].map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase()}`} className="text-gray-400 hover:text-purple-400 transition-colors text-sm flex items-center group">
                    <span className="w-0 group-hover:w-2 h-px bg-purple-400 mr-0 group-hover:mr-2 transition-all"></span>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services - Spans 3 columns */}
          <div className="lg:col-span-3">
            <h3 className="text-white font-semibold text-lg mb-6">Services</h3>
            <ul className="space-y-4">
              {[
                'Website Development',
                'E-Commerce Solutions',
                'Web Applications',
                'UI/UX Design'
              ].map((service) => (
                <li key={service}>
                  <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors text-sm flex items-center justify-between group">
                    {service}
                    <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact - Spans 3 columns */}
          <div className="lg:col-span-3">
            <h3 className="text-white font-semibold text-lg mb-6">Get in Touch</h3>
            <ul className="space-y-5">
              <li className="flex items-start gap-3 group">
                <div className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-purple-400 group-hover:border-purple-500/50 transition-colors">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Email us</p>
                  <a href="mailto:info@apetechinnovation.com" className="text-gray-300 hover:text-white transition-colors text-sm break-all">
                    info@apetechinnovation.com
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3 group">
                <div className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-blue-400 group-hover:border-blue-500/50 transition-colors">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Call us</p>
                  <span className="text-gray-300 text-sm">+1 (555) 123-4567</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom section */}
        <div className="pt-8 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-500 text-sm text-center md:text-left">
            © {currentYear} <span className="text-gray-300 font-medium">APE TECH INNOVATION</span>. All rights reserved.
          </p>
          <div className="flex gap-8">
            <a href="#" className="text-gray-500 hover:text-gray-300 text-xs transition-colors">Privacy Policy</a>
            <a href="#" className="text-gray-500 hover:text-gray-300 text-xs transition-colors">Terms of Service</a>
            <a href="#" className="text-gray-500 hover:text-gray-300 text-xs transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}