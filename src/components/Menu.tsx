import { motion } from 'framer-motion';

const menuItems = {
  starters: [
    { name: 'Wagyu Beef Tartare', description: 'Quail egg, black truffle, toasted brioche, mustard emulsion', price: 'R285' },
    { name: 'Seared Scallops', description: 'Cauliflower purée, crispy pancetta, brown butter, capers', price: 'R310' },
    { name: 'Heirloom Tomato Consommé', description: 'Burrata, basil oil, olive crumb, micro greens', price: 'R210' },
  ],
  mains: [
    { name: 'Kalahari Springbok Loin', description: 'Sweet potato fondant, baby carrots, juniper berry jus', price: 'R450' },
    { name: 'Pan-Roasted Kingklip', description: 'Saffron risotto, charred asparagus, lemon beurre blanc', price: 'R395' },
    { name: 'Wild Mushroom Ravioli', description: 'Porcini brodo, shaved parmesan, white truffle oil', price: 'R320' },
  ],
  desserts: [
    { name: 'Dark Chocolate Fondant', description: 'Madagascar vanilla bean ice cream, hazelnut praline', price: 'R195' },
    { name: 'Lemon Basil Tart', description: 'Toasted meringue, raspberry coulis, gold leaf', price: 'R180' },
    { name: 'Artisanal Cheese Selection', description: 'Local preserves, honeycomb, lavash crackers', price: 'R250' },
  ],
};

const MenuCategory = ({ title, items, delay }: { title: string, items: any[], delay: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.8, delay }}
    className="mb-16"
  >
    <h3 className="font-heading text-3xl text-brand-gold mb-8 text-center uppercase tracking-widest">{title}</h3>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {items.map((item, index) => (
        <motion.div
          key={index}
          whileHover={{ y: -5, boxShadow: "0 10px 30px -10px rgba(201,168,76,0.15)" }}
          className="border border-brand-gold/20 p-8 bg-brand-primary/50 transition-all duration-300 group cursor-pointer"
        >
          <div className="flex justify-between items-baseline mb-4">
            <h4 className="font-heading text-xl text-brand-white group-hover:text-brand-gold transition-colors">{item.name}</h4>
            <span className="text-brand-gold font-medium ml-4">{item.price}</span>
          </div>
          <p className="text-brand-white/60 text-sm font-light leading-relaxed">{item.description}</p>
        </motion.div>
      ))}
    </div>
  </motion.div>
);

export default function Menu() {
  return (
    <section id="menu" className="py-24 bg-brand-black relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <p className="text-brand-gold text-sm uppercase tracking-[0.3em] mb-4">Culinary Journey</p>
          <h2 className="font-heading text-4xl md:text-5xl text-brand-white">
            Tasting <span className="italic text-brand-gold">Menu</span>
          </h2>
        </motion.div>

        <MenuCategory title="Starters" items={menuItems.starters} delay={0.1} />
        <MenuCategory title="Mains" items={menuItems.mains} delay={0.2} />
        <MenuCategory title="Desserts" items={menuItems.desserts} delay={0.3} />
        
        <div className="text-center mt-12">
          <p className="text-brand-white/40 text-sm italic">
            Please inform us of any dietary requirements. A discretionary 12.5% service charge will be added to tables of 6 or more.
          </p>
        </div>
      </div>
    </section>
  );
}
