import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Sparkles, Timer, Rocket } from "lucide-react";
import offer1 from "@assets/generated_images/limited_time_offer_neon_banner_with_discount_percentage.png";
import offer2 from "@assets/generated_images/startup_website_package_deal_visualization.png";
import offer3 from "@assets/generated_images/digital_marketing_growth_offer_banner.png";
import { GetQuoteDialog } from "@/components/ui/get-quote-dialog";

const offers = [
  {
    image: offer1,
    title: "Flat 50% OFF on First Website",
    desc: "Get your business online today! Premium design, free domain & hosting included for the first year.",
    code: "WEB50",
    icon: Sparkles,
    color: "text-yellow-400"
  },
  {
    image: offer2,
    title: "Startup Launch Package",
    desc: "Logo + Website + Social Media Setup + 500 Business Cards. All-in-one solution for new founders.",
    code: "STARTUP",
    icon: Rocket,
    color: "text-purple-400"
  },
  {
    image: offer3,
    title: "Digital Growth Booster",
    desc: "Sign up for 3 months of SEO & Social Media marketing and get 1 month absolutely FREE!",
    code: "GROWTH",
    icon: Timer,
    color: "text-green-400"
  }
];

export function OfferCarousel() {
  const [emblaRef] = useEmblaCarousel({ loop: true, align: "center" }, [Autoplay({ delay: 4000 })]);

  return (
    <section className="py-16 relative overflow-hidden">
      <div className="container mx-auto px-6 mb-8">
        <h2 className="font-display text-3xl font-bold flex items-center gap-3">
          <Sparkles className="text-yellow-400 animate-pulse" /> Special Offers
        </h2>
      </div>
      
      <div className="overflow-hidden px-6" ref={emblaRef}>
        <div className="flex gap-6">
          {offers.map((offer, index) => (
            <div key={index} className="flex-[0_0_100%] md:flex-[0_0_45%] lg:flex-[0_0_30%] min-w-0 pl-4">
              <motion.div 
                whileHover={{ scale: 1.02 }}
                className="h-full"
              >
                <Card className="h-full overflow-hidden border-0 relative group rounded-2xl">
                  {/* Glowing Border Effect */}
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-primary via-accent to-secondary opacity-75 blur group-hover:opacity-100 transition duration-500"></div>
                  
                  <div className="relative h-full bg-[#0a0a1f] rounded-2xl overflow-hidden flex flex-col">
                    <div className="relative h-48 overflow-hidden">
                      <img 
                        src={offer.image} 
                        alt={offer.title} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a1f] to-transparent opacity-80" />
                      <div className="absolute bottom-4 left-4 right-4">
                        <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/50 backdrop-blur-md border border-white/10 text-xs font-bold ${offer.color} mb-2`}>
                          <offer.icon className="w-3 h-3" /> LIMITED TIME
                        </div>
                        <h3 className="font-display text-xl font-bold leading-tight">{offer.title}</h3>
                      </div>
                    </div>
                    
                    <CardContent className="p-6 flex flex-col flex-grow">
                      <p className="text-gray-400 text-sm mb-4 flex-grow">{offer.desc}</p>
                      <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/10">
                        <div className="text-xs text-gray-500">
                          Use Code: <span className="font-mono text-white font-bold ml-1 bg-white/10 px-2 py-1 rounded border border-white/10 border-dashed">{offer.code}</span>
                        </div>
                        <GetQuoteDialog 
                          triggerText="Claim Offer" 
                          className="h-8 text-xs bg-white/10 hover:bg-white/20 border-0"
                        />
                      </div>
                    </CardContent>
                  </div>
                </Card>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
