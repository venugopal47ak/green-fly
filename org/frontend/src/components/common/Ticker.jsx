import { motion } from 'framer-motion';

const tickerItems = [
  'Free delivery on orders above ₹999',
  '100% Organic & Handcrafted',
  'Traditional Homemade Recipes',
  'Export Quality Products',
  'Sun-cured with Love',
];

const Ticker = () => {
  return (
    <div className="sticky top-0 z-[60] flex overflow-hidden bg-moss py-2 text-ivory">
      <motion.div
        className="flex whitespace-nowrap"
        animate={{
          x: [0, -1000],
        }}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: 'loop',
            duration: 20,
            ease: 'linear',
          },
        }}
      >
        {[...tickerItems, ...tickerItems].map((item, index) => (
          <span key={index} className="mx-8 flex items-center gap-4 text-xs font-bold uppercase tracking-widest">
            <span className="h-1 w-1 rounded-full bg-ember" />
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  );
};

export default Ticker;
