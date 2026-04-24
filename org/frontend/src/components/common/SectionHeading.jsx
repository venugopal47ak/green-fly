import { motion } from 'framer-motion';

const SectionHeading = ({ eyebrow, title, description, align = 'left' }) => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.25 }}
    transition={{ duration: 0.5 }}
    className={align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}
  >
    {eyebrow ? (
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-clay">
        {eyebrow}
      </p>
    ) : null}
    <h2 className="font-display text-3xl text-ink sm:text-4xl">{title}</h2>
    {description ? <p className="mt-4 subtle-copy">{description}</p> : null}
  </motion.div>
);

export default SectionHeading;
