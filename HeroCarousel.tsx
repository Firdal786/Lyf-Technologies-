import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import heroBg1 from "@assets/generated_images/abstract_futuristic_tech_background_with_neon_gradients.png";
import heroBg2 from "@assets/generated_images/modern_software_development_team_collaborating_in_futuristic_office.png";
import heroBg3 from "@assets/generated_images/digital_cloud_infrastructure_and_server_room.png";

const slides = [
  {
    image: heroBg1,
    title: "Innovating Digital Reality",
    subtitle: "We craft immersive digital experiences that propel businesses into the future.",
    cta: "Start Project"
  },
  {
    image: heroBg2,
    title: "Expert Engineering Teams",
    subtitle: "World-class developers building robust, scalable software solutions for your needs.",
    cta: "Meet Our Team"
  },
  {
    image: heroBg3,
    title: "Cloud & Infrastructure",
    subtitle: "Secure, high-performance cloud architecture to power your digital transformation.",
    cta: "Explore Solutions"
  }
];

export function HeroCarousel() {
  const [emblaRef] = useEmblaCarousel({ loop: true }, [Autoplay({ delay: 5000 })]);

  return (
    <div className="relative h-screen overflow-hidden bg-background" ref={emblaRef}>
      <div className="flex h-full">
        {slides.map((slide, index) => (
          <div key={index} className="relative flex-[0_0_100%] min-w-0 h-full">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0">
              <img 
                src={slide.image} 
                alt={slide.title} 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/30" />
              <div className="absolute inset-0 bg-black/40" />
            </div>

            {/* Content */}
            <div className="relative z-10 container mx-auto px-6 h-full flex flex-col justify-center items-center text-center pt-20">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="max-w-4xl"
              >
                <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-6 text-white drop-shadow-2xl">
                  {slide.title}
                </h1>
                <p className="text-lg md:text-2xl text-gray-200 max-w-2xl mx-auto mb-10 drop-shadow-lg font-light">
                  {slide.subtitle}
                </p>
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-white min-w-[180px] h-14 text-lg shadow-[0_0_30px_-5px_var(--color-primary)] rounded-full group">
                  {slide.cta} <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </motion.div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
