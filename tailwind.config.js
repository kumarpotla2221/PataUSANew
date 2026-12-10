/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        fraunces: ['Fraunces', 'Noto Sans Telugu', 'serif'],
        jakarta: ['"neuzeit-grotesk"', 'sans-serif'],
        dmsans: ['"DM Sans"', 'sans-serif'],
        grotesk: ['"Space Grotesk"', 'sans-serif'],
        telugu:['"Noto Sans Telugu"', '"Noto Sans"', 'sans-serif'],
      },
      colors: {
        pata: {
          orange: '#c16c19',
          brown: '#733600',
          rust: '#9e4a00',
          maroon: '#8f033b',
          plum: '#8a2d5a',
          green: '#016f04',
          ink: '#0b1c30',
          navy: '#172e5f',
          cream: '#f3f2d2',
          ivory: '#fffed8',
          sand: '#ffd395',
          peach: '#ffa355',
          slate: '#44464f',
        },
      },
    },
  },
  plugins: [],
};
