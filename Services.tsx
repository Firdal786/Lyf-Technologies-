import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";
import { motion } from "framer-motion";
import { 
  Code2, 
  Smartphone, 
  BrainCircuit, 
  Cloud, 
  ShieldCheck, 
  Car,
  Database,
  Globe,
  Lock,
  Palette,
  Megaphone,
  Monitor
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function Services() {
  const serviceCategories = [
    {
      title: "Web Designing",
      icon: Monitor,
      color: "text-blue-400",
      services: [
        "Business Website",
        "E-commerce",
        "Landing Pages",
        "Portfolio Websites",
        "Institute/School Websites",
        "Custom Designs (React, WordPress)"
      ]
    },
    {
      title: "Mobile App Development",
      icon: Smartphone,
      color: "text-green-400",
      services: [
        "Android Apps",
        "iOS Apps",
        "Hybrid Apps",
        "UI/UX Designing",
        "App UI Prototypes",
        "App Publishing Support"
      ]
    },
    {
      title: "Software Development",
      icon: Code2,
      color: "text-purple-400",
      services: [
        "Billing Software",
        "Inventory Management",
        "School Management",
        "Restaurant POS",
        "CRM Systems",
        "Accounting Software"
      ]
    },
    {
      title: "Digital Marketing",
      icon: Megaphone,
      color: "text-pink-400",
      services: [
        "Social Media Management",
        "Meta Ads (FB + Insta)",
        "Google Ads",
        "Website SEO",
        "Email Marketing",
        "Brand Strategy"
      ]
    },
    {
      title: "Insurance Services",
      icon: ShieldCheck,
      color: "text-yellow-400",
      services: [
        "Life Insurance",
        "Health Insurance",
        "Term Plan",
        "Motor Insurance",
        "Business Insurance",
        "Claim Assistance"
      ]
    },
    {
      title: "Additional Services",
      icon: Palette,
      color: "text-orange-400",
      services: [
        "Logo Designing",
        "Poster Designing",
        "Brochure Design",
        "Video Editing",
        "Domain + Hosting",
        "WhatsApp API Setup"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden pt-20">
      <Navbar />
      
      {/* Header */}
      <section className="py-20 bg-white/5 relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-5xl md:text-6xl font-bold mb-6"
          >
            Our Comprehensive <span className="text-gradient">Services</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-400 max-w-2xl mx-auto"
          >
            From code to coverage, we provide everything your business needs to thrive.
          </motion.p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {serviceCategories.map((category, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="glass border-white/5 h-full hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 group">
                  <CardHeader>
                    <div className={`w-14 h-14 rounded-xl bg-white/5 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      <category.icon className={`w-7 h-7 ${category.color}`} />
                    </div>
                    <CardTitle className="font-display text-2xl">{category.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {category.services.map((item, idx) => (
                        <li key={idx} className="flex items-center gap-3 text-gray-400">
                          <div className={`w-1.5 h-1.5 rounded-full ${category.color.replace('text-', 'bg-')}`} />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <Button className="w-full mt-8 bg-white/5 hover:bg-white/10 text-white border border-white/10">
                      Learn More
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary/10 border-y border-primary/20">
         <div className="container mx-auto px-6 text-center">
            <h2 className="font-display text-3xl font-bold mb-6">Not sure what you need?</h2>
            <p className="text-gray-400 mb-8 max-w-2xl mx-auto">Schedule a free consultation with our experts to discuss your project requirements or insurance needs.</p>
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/20">
              Book Free Consultation
            </Button>
         </div>
      </section>

      <WhatsAppButton />
      <Footer />
    </div>
  );
}
