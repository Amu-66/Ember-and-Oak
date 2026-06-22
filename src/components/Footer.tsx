export default function Footer() {
  return (
    <footer className="bg-brand-black border-t border-brand-white/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left mb-16">
          <div className="flex flex-col items-center md:items-start">
            <a href="#" className="font-heading text-2xl text-brand-gold tracking-wider mb-6 block">
              Ember & Oak
            </a>
            <p className="text-brand-white/50 text-sm font-light max-w-xs">
              Where every meal becomes a memory. Fine dining experience in the heart of Sandton, Johannesburg.
            </p>
          </div>
          
          <div className="flex flex-col items-center md:items-start">
            <h4 className="text-brand-white font-medium mb-6 uppercase tracking-wider text-sm">Quick Links</h4>
            <ul className="space-y-4">
              <li><a href="#about" className="text-brand-white/50 hover:text-brand-gold text-sm transition-colors">Our Story</a></li>
              <li><a href="#menu" className="text-brand-white/50 hover:text-brand-gold text-sm transition-colors">Tasting Menu</a></li>
              <li><a href="#reservation" className="text-brand-white/50 hover:text-brand-gold text-sm transition-colors">Reservations</a></li>
              <li><a href="#contact" className="text-brand-white/50 hover:text-brand-gold text-sm transition-colors">Contact & Location</a></li>
            </ul>
          </div>

          <div className="flex flex-col items-center md:items-start">
            <h4 className="text-brand-white font-medium mb-6 uppercase tracking-wider text-sm">Newsletter</h4>
            <p className="text-brand-white/50 text-sm font-light mb-4">
              Subscribe to receive updates on seasonal menus and exclusive events.
            </p>
            <form className="w-full flex" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Email Address" 
                className="bg-brand-primary border border-brand-white/10 text-brand-white px-4 py-2 w-full focus:outline-none focus:border-brand-gold text-sm transition-colors"
                required
              />
              <button type="submit" className="bg-brand-gold text-brand-primary px-4 py-2 text-sm uppercase tracking-wider font-medium hover:bg-brand-white transition-colors">
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-brand-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-brand-white/40 text-xs">
            &copy; {new Date().getFullYear()} Ember & Oak. All rights reserved.
          </p>
          <div className="flex gap-4">
            <a href="#" className="text-brand-white/40 hover:text-brand-gold text-xs transition-colors">Privacy Policy</a>
            <a href="#" className="text-brand-white/40 hover:text-brand-gold text-xs transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
