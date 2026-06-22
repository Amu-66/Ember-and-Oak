import { motion, useScroll, useTransform } from 'framer-motion';

export default function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background with slow zoom */}
      <motion.div
        className="absolute inset-0 z-0"
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 10, ease: "easeOut" }}
      >
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url("https://images.pexels.com/photos/24186304/pexels-photo-24186304.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1080&w=1920")' }}
        />
        <div className="absolute inset-0 bg-brand-black/70" /> {/* Dark overlay */}
      </motion.div>

      {/* Content */}
      <motion.div 
        style={{ y, opacity }}
        className="relative z-10 text-center px-4 max-w-4xl mx-auto flex flex-col items-center"
      >
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="text-brand-gold text-sm md:text-base uppercase tracking-[0.3em] mb-6"
        >
          Fine dining experience in the heart of Sandton
        </motion.p>
        
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
          className="font-heading text-5xl md:text-7xl lg:text-8xl text-brand-white leading-tight mb-12 text-balance"
        >
          Where Every Meal <br/>
          <span className="italic text-brand-gold">Becomes a Memory</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="flex flex-col sm:flex-row gap-6 justify-center w-full sm:w-auto"
        >
          <a
            href="#reservation"
            className="px-8 py-4 bg-brand-gold text-brand-primary font-medium hover:bg-brand-white transition-colors duration-300 uppercase tracking-widest text-sm"
          >
            Reserve a Table
          </a>
          <a
            href="#menu"
            className="px-8 py-4 border border-brand-white/30 text-brand-white hover:border-brand-gold hover:text-brand-gold transition-colors duration-300 uppercase tracking-widest text-sm"
          >
            View Menu
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
