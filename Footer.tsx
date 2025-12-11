import { Link } from "wouter";
import { Facebook, Instagram, Twitter, Linkedin, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="pt-16 pb-8 border-t border-white/10 bg-background relative z-10">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div>
            <Link href="/">
              <a className="flex items-center gap-2 mb-6 cursor-pointer">
                <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded flex items-center justify-center">
                  <span className="font-display font-bold text-lg text-white">L</span>
                </div>
                <span className="font-display font-bold text-xl">Lyf Technologies</span>
              </a>
            </Link>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Empowering businesses with cutting-edge technology, innovative design, and comprehensive security solutions. Your partner in digital transformation.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-white mb-6 text-lg">Quick Links</h3>
            <ul className="space-y-3 text-gray-400">
              <li><Link href="/"><a className="hover:text-primary transition-colors">Home</a></Link></li>
              <li><Link href="/about"><a className="hover:text-primary transition-colors">About Us</a></Link></li>
              <li><Link href="/services"><a className="hover:text-primary transition-colors">Services</a></Link></li>
              <li><Link href="/portfolio"><a className="hover:text-primary transition-colors">Portfolio</a></Link></li>
              <li><Link href="/pricing"><a className="hover:text-primary transition-colors">Pricing</a></Link></li>
              <li><Link href="/contact"><a className="hover:text-primary transition-colors">Contact</a></Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-bold text-white mb-6 text-lg">Our Services</h3>
            <ul className="space-y-3 text-gray-400">
              <li><Link href="/services"><a className="hover:text-primary transition-colors">Web Designing</a></Link></li>
              <li><Link href="/services"><a className="hover:text-primary transition-colors">Mobile Apps</a></Link></li>
              <li><Link href="/services"><a className="hover:text-primary transition-colors">Digital Marketing</a></Link></li>
              <li><Link href="/services"><a className="hover:text-primary transition-colors">Software Development</a></Link></li>
              <li><Link href="/services"><a className="hover:text-primary transition-colors">Insurance Services</a></Link></li>
              <li><Link href="/services"><a className="hover:text-primary transition-colors">Graphic Design</a></Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-white mb-6 text-lg">Contact Us</h3>
            <ul className="space-y-4 text-gray-400">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-primary shrink-0 mt-1" />
                <div>
                  <div className="font-medium text-white">Phone</div>
                  <a href="tel:+919063022451" className="hover:text-primary transition-colors">+91 9063022451</a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-primary shrink-0 mt-1" />
                <div>
                  <div className="font-medium text-white">Email</div>
                  <a href="mailto:hello@lyftechnologies.in" className="hover:text-primary transition-colors">hello@lyftechnologies.in</a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-1" />
                <div>
                  <div className="font-medium text-white">Address</div>
                  <span>Hyderabad, India</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <div>
            © 2025 Lyf Technologies. All rights reserved.
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Refund Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms & Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
