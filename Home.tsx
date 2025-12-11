import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";
import { HeroCarousel } from "@/components/home/HeroCarousel";
import { OfferCarousel } from "@/components/home/OfferCarousel";
import { motion } from "framer-motion";
import { 
  Code2, 
  Smartphone, 
  Megaphone,
  ShieldCheck, 
  ArrowRight,
  Zap,
  CheckCircle2,
  Users,
  Clock
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";
import { GetQuoteDialog } from "@/components/ui/get-quote-dialog";

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />
      <HeroCarousel />

      <OfferCarousel />

      {/* Services Section */}
      <section className="py-24 relative">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16">
            <div>
              <h2 className="font-display text-4xl font-bold mb-4">Our Core Services</h2>
              <p className="text-gray-400 max-w-md">Empowering businesses with Technology, Design & Security.</p>
            </div>
            <Link href="/services">
              <Button variant="link" className="text-primary p-0 h-auto group cursor-pointer hover:no-underline">
                View all services <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>

          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {[
              { icon: Code2, title: "Web Designing", desc: "Business websites, E-commerce, Landing pages & more." },
              { icon: Smartphone, title: "App Development", desc: "Android & iOS apps with modern UI/UX design." },
              { icon: ShieldCheck, title: "Insurance Solutions", desc: "Life, Health, Motor & Business insurance coverage." },
              { icon: Megaphone, title: "Digital Marketing", desc: "SEO, Social Media, Ads & Brand Strategy." }
            ].map((service, i) => (
              <motion.div key={i} variants={fadeIn}>
                <Card className="glass-card h-full hover-lift hover-glow group">
                  <CardContent className="p-8">
                    <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300 shadow-inner ring-1 ring-white/10">
                      <service.icon className="w-7 h-7 text-primary group-hover:text-white transition-colors" />
                    </div>
                    <h3 className="font-display text-xl font-bold mb-3 group-hover:text-primary transition-colors">{service.title}</h3>
                    <p className="text-sm text-gray-400 leading-relaxed mb-6">
                      {service.desc}
                    </p>
                    <div className="mt-auto pt-4 border-t border-white/5">
                      <GetQuoteDialog 
                         triggerText="Get Quote" 
                         className="w-full bg-white/5 hover:bg-primary hover:text-white border-0 transition-colors"
                      />
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-white/5 relative overflow-hidden">
         <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
         
         <div className="container mx-auto px-6">
            <div className="text-center mb-16">
               <h2 className="font-display text-4xl font-bold mb-6">Why Choose <span className="text-gradient">Lyf Technologies</span>?</h2>
               <p className="text-gray-400 max-w-2xl mx-auto">We combine technical expertise with industry knowledge to deliver exceptional results.</p>
            </div>

            <div className="grid md:grid-cols-4 gap-8">
               {[
                 { icon: Clock, title: "Fast Delivery", desc: "Timely project completion" },
                 { icon: Users, title: "Expert Developers", desc: "Skilled & experienced team" },
                 { icon: Zap, title: "24x7 Support", desc: "Always here to help you" },
                 { icon: CheckCircle2, title: "Affordable", desc: "Best pricing in the market" }
               ].map((item, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="text-center p-6 glass rounded-2xl border border-white/5 hover:border-primary/30 transition-all hover:shadow-[0_0_30px_-10px_var(--color-primary)] hover:-translate-y-1"
                  >
                     <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-4 ring-1 ring-primary/20">
                        <item.icon className="w-8 h-8 text-primary" />
                     </div>
                     <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                     <p className="text-sm text-gray-400">{item.desc}</p>
                  </motion.div>
               ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 mt-20 border-t border-white/10 pt-12 max-w-4xl mx-auto text-center">
              <div className="group">
                <div className="text-4xl md:text-5xl font-bold text-white mb-2 group-hover:text-primary transition-colors">5+</div>
                <div className="text-sm text-primary uppercase tracking-wider font-bold">Years Experience</div>
              </div>
              <div className="group">
                <div className="text-4xl md:text-5xl font-bold text-white mb-2 group-hover:text-secondary transition-colors">100+</div>
                <div className="text-sm text-secondary uppercase tracking-wider font-bold">Projects Done</div>
              </div>
              <div className="group">
                <div className="text-4xl md:text-5xl font-bold text-white mb-2 group-hover:text-accent transition-colors">50+</div>
                <div className="text-sm text-accent uppercase tracking-wider font-bold">Happy Clients</div>
              </div>
            </div>
         </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative">
        <div className="container mx-auto px-6 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto glass p-12 rounded-3xl border border-white/10 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10 opacity-50"></div>
            <div className="relative z-10">
               <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">Let's Build Something Amazing</h2>
               <p className="text-gray-400 text-lg mb-10">
                 Ready to take your business to the next level? Get in touch with us today for a free consultation.
               </p>
               <GetQuoteDialog 
                  triggerText="Start Your Project Now"
                  className="bg-gradient-to-r from-primary to-accent hover:opacity-90 text-white min-w-[200px] h-14 text-lg rounded-full shadow-lg hover:shadow-primary/50 transition-all border-0"
               />
            </div>
          </motion.div>
        </div>
      </section>

      <WhatsAppButton />
      <Footer />
    </div>
  );
}
