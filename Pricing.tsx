import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, Zap } from "lucide-react";

export default function Pricing() {
  const plans = [
    {
      category: "Web Designing",
      items: [
        { name: "Basic Website", price: "₹2,999", features: ["1-3 Pages", "Mobile Responsive", "Contact Form", "Social Media Integration", "1 Month Support"] },
        { name: "Business Website", price: "₹4,999", features: ["5-8 Pages", "SEO Friendly", "Speed Optimization", "Google Maps", "3 Months Support"], popular: true },
        { name: "E-Commerce", price: "₹9,999", features: ["Unlimited Products", "Payment Gateway", "Admin Panel", "User Login", "6 Months Support"] }
      ]
    },
    {
      category: "Digital Marketing",
      items: [
        { name: "Starter", price: "₹1,999/mo", features: ["Social Media Management", "3 Posts/Week", "Basic SEO", "Monthly Report"] },
        { name: "Growth", price: "₹4,999/mo", features: ["Social Media + Ads", "5 Posts/Week", "Google My Business", "Advanced SEO", "Weekly Reports"], popular: true }
      ]
    },
    {
      category: "App Development",
      items: [
        { name: "App UI Design", price: "₹1,999", features: ["Modern UI/UX", "5 Screens", "Prototype", "Source File"] },
        { name: "Full App Dev", price: "₹9,999+", features: ["Android + iOS", "Admin Panel", "API Integration", "Play Store Upload", "1 Year Support"] }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden pt-20">
      <Navbar />
      
      <section className="py-20 bg-white/5 relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-5xl md:text-6xl font-bold mb-6"
          >
            Affordable <span className="text-gradient">Pricing</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-400 max-w-2xl mx-auto"
          >
            Transparent pricing with no hidden costs. Choose the plan that fits your business needs.
          </motion.p>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-6">
          {plans.map((category, catIndex) => (
            <div key={catIndex} className="mb-20 last:mb-0">
              <motion.h2 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="font-display text-3xl font-bold mb-10 border-l-4 border-primary pl-4"
              >
                {category.category}
              </motion.h2>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {category.items.map((plan, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="h-full"
                  >
                    <Card className={`h-full glass border-white/5 relative overflow-hidden transition-all duration-300 hover:-translate-y-2 ${plan.popular ? 'border-primary/50 shadow-[0_0_30px_-10px_var(--color-primary)]' : ''}`}>
                      {plan.popular && (
                        <div className="absolute top-0 right-0 bg-primary text-white text-xs font-bold px-3 py-1 rounded-bl-lg">
                          MOST POPULAR
                        </div>
                      )}
                      
                      <CardContent className="p-8 flex flex-col h-full">
                        <h3 className="font-display text-2xl font-bold mb-2">{plan.name}</h3>
                        <div className="text-4xl font-bold text-primary mb-6">{plan.price}</div>
                        
                        <div className="space-y-4 mb-8 flex-grow">
                          {plan.features.map((feature, fIndex) => (
                            <div key={fIndex} className="flex items-start gap-3">
                              <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center shrink-0 mt-0.5">
                                <Check className="w-3 h-3 text-primary" />
                              </div>
                              <span className="text-gray-300 text-sm">{feature}</span>
                            </div>
                          ))}
                        </div>

                        <Button className={`w-full ${plan.popular ? 'bg-primary hover:bg-primary/90' : 'bg-white/10 hover:bg-white/20'} text-white`}>
                          Choose Plan
                        </Button>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
          
          <div className="mt-16 p-8 rounded-2xl glass border border-secondary/30 text-center">
             <h3 className="text-2xl font-bold mb-2">Need Insurance?</h3>
             <p className="text-gray-400 mb-6">Get a free policy checkup and consultation for Life, Health, Motor, and Business insurance.</p>
             <Button className="bg-secondary hover:bg-secondary/90 text-background font-bold">Get Free Quote</Button>
          </div>
        </div>
      </section>

      <WhatsAppButton />
      <Footer />
    </div>
  );
}
