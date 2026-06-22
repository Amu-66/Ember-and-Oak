import { useState } from 'react';
import { motion } from 'framer-motion';

export default function Reservation() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <section id="reservation" className="py-24 bg-brand-primary relative border-t border-b border-brand-white/5">
      <div className="max-w-4xl mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-4xl md:text-5xl text-brand-gold mb-6">
            Reserve Your <span className="italic">Table</span>
          </h2>
          <p className="text-brand-white/70 max-w-2xl mx-auto font-light">
            Join us for an unforgettable dining experience. For parties larger than 8, please contact the restaurant directly.
          </p>
        </motion.div>

        {isSubmitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-brand-black/50 border border-brand-gold/30 p-12 text-center"
          >
            <div className="w-16 h-16 rounded-full border-2 border-brand-gold mx-auto flex items-center justify-center mb-6">
              <svg className="w-8 h-8 text-brand-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="font-heading text-2xl text-brand-white mb-4">Reservation Requested</h3>
            <p className="text-brand-gold">Thank you — we'll confirm your booking within 2 hours.</p>
          </motion.div>
        ) : (
          <motion.form
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            onSubmit={handleSubmit}
            className="space-y-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-brand-white/70 text-sm uppercase tracking-wider mb-2">Name</label>
                <input required type="text" className="w-full bg-brand-black border border-brand-white/10 text-brand-white px-4 py-3 focus:outline-none focus:border-brand-gold transition-colors" />
              </div>
              <div>
                <label className="block text-brand-white/70 text-sm uppercase tracking-wider mb-2">Phone Number</label>
                <input required type="tel" className="w-full bg-brand-black border border-brand-white/10 text-brand-white px-4 py-3 focus:outline-none focus:border-brand-gold transition-colors" />
              </div>
              <div>
                <label className="block text-brand-white/70 text-sm uppercase tracking-wider mb-2">Date</label>
                <input required type="date" className="w-full bg-brand-black border border-brand-white/10 text-brand-white px-4 py-3 focus:outline-none focus:border-brand-gold transition-colors [color-scheme:dark]" />
              </div>
              <div>
                <label className="block text-brand-white/70 text-sm uppercase tracking-wider mb-2">Time</label>
                <select required className="w-full bg-brand-black border border-brand-white/10 text-brand-white px-4 py-3 focus:outline-none focus:border-brand-gold transition-colors appearance-none">
                  <option value="">Select a time</option>
                  <option value="18:00">18:00</option>
                  <option value="18:30">18:30</option>
                  <option value="19:00">19:00</option>
                  <option value="19:30">19:30</option>
                  <option value="20:00">20:00</option>
                  <option value="20:30">20:30</option>
                  <option value="21:00">21:00</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block text-brand-white/70 text-sm uppercase tracking-wider mb-2">Number of Guests</label>
                <select required className="w-full bg-brand-black border border-brand-white/10 text-brand-white px-4 py-3 focus:outline-none focus:border-brand-gold transition-colors appearance-none">
                  {[1,2,3,4,5,6,7,8].map(num => (
                    <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
                  ))}
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block text-brand-white/70 text-sm uppercase tracking-wider mb-2">Special Requests</label>
                <textarea rows={3} className="w-full bg-brand-black border border-brand-white/10 text-brand-white px-4 py-3 focus:outline-none focus:border-brand-gold transition-colors resize-none placeholder-brand-white/30" placeholder="Allergies, special occasions, etc." />
              </div>
            </div>
            <div className="pt-4 text-center">
              <button
                type="submit"
                className="px-10 py-4 bg-brand-gold text-brand-primary font-medium hover:bg-brand-white transition-colors duration-300 uppercase tracking-widest text-sm w-full md:w-auto"
              >
                Confirm Reservation
              </button>
            </div>
          </motion.form>
        )}
      </div>
    </section>
  );
}
