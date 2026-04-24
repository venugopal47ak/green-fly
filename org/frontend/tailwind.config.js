/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        night: '#102614',
        ivory: '#FFF8E1',
        sand: '#F5E5B8',
        clay: '#8D5A36',
        ember: '#FFB300',
        moss: '#1B5E20',
        smoke: '#26492A',
        ink: '#18301C',
        mist: '#D9C6A0',
        turmeric: '#E19022',
        olive: '#648C3D',
        tamarind: '#5B3721',
      },
      fontFamily: {
        sans: ['"Manrope"', 'sans-serif'],
        display: ['"Cormorant Garamond"', 'serif'],
      },
      boxShadow: {
        card: '0 18px 55px rgba(44, 63, 29, 0.12)',
        glow: '0 14px 34px rgba(255, 179, 0, 0.24)',
      },
      backgroundImage: {
        grain:
          'radial-gradient(circle at 20% 20%, rgba(255,248,225,0.35), transparent 30%), radial-gradient(circle at 80% 0%, rgba(255,179,0,0.15), transparent 22%), linear-gradient(135deg, rgba(255,255,255,0.08), rgba(255,255,255,0))',
        spice:
          'radial-gradient(circle at 10% 20%, rgba(255,179,0,0.22), transparent 20%), radial-gradient(circle at 80% 10%, rgba(141,90,54,0.18), transparent 22%), linear-gradient(135deg, rgba(27,94,32,0.95), rgba(38,73,42,0.94))',
      },
    },
  },
  plugins: [],
};
