import { motion } from 'framer-motion';

export default function About() {
  return (
    <section id="about" className="py-24 bg-brand-primary relative overflow-hidden">
      {/* Decorative gold line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1px] h-24 bg-brand-gold/30" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 mt-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="aspect-[4/5] relative overflow-hidden">
              <img
                src="https://images.pexels.com/photos/8856579/pexels-photo-8856579.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1000&w=800"
                alt="Elegant restaurant interior with candlelight"
                className="object-cover w-full h-full"
              />
              <div className="absolute inset-0 bg-brand-black/20" />
            </div>
            {/* Gold frame accent */}
            <div className="absolute -inset-4 border border-brand-gold/30 -z-10 translate-x-8 translate-y-8" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
            className="flex flex-col justify-center"
          >
            <h2 className="font-heading text-4xl md:text-5xl text-brand-white mb-8">
              Our <span className="italic text-brand-gold">Story</span>
            </h2>
            
            <div className="space-y-6 text-brand-white/80 font-light leading-relaxed">
              <p>
                Nestled in the vibrant heart of Sandton, Ember & Oak was born from a singular vision: to create a dining experience that transcends the plate. Our founders envisioned a sanctuary where culinary artistry meets unmatched ambiance.
              </p>
              <p>
                We believe that true luxury lies in the details. From the soft glow of candlelight illuminating bespoke tableware to the meticulously sourced local ingredients, every element is curated to evoke a sense of wonder and warmth. Our craft is rooted in a deep respect for tradition, infused with a relentless passion for innovation.
              </p>
              <p>
                At Ember & Oak, excellence isn't just a standard; it's our promise. Our award-winning culinary team approaches each dish as a masterpiece, ensuring that from the first bite to the final lingering taste, your time with us is nothing short of extraordinary.
              </p>
            </div>

            <div className="mt-12">
              <img 
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/Signature_of_John_Hancock.svg/1200px-Signature_of_John_Hancock.svg.png" 
                alt="Chef Signature" 
                className="h-12 opacity-50 invert" 
              />
              <p className="mt-2 text-sm text-brand-gold tracking-widest uppercase">Executive Chef</p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
