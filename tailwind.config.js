/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{html,js,jsx,ts,tsx}",
    "./public/index.html",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'var(--primary)',
        borderColor:'var(--borderColor)' ,
        lightMode:'var(--lightMode)' ,
        inputlight:'var(--inputlight)',
        defaultDark:'var(--defaultDark)',
        footerbg:'var(--footerbg)',
        footerborder: 'var(--footerborder)',
        footercard:'var(--footercard)',
        secondary:'var(--secondary)',
        dark:'var(--dark)',
        bggray : 'var(--bggray)',
        salecard: 'var(--salecard)',
        salebutton: 'var(--salebutton)',
        textgray:'var(--textgray)',
        labelbg :'var(--labelbg)',
        tertiary:'var(--tertiary)'
      },
      screens: {
        'xs': '475px', 
        'semism':'580px', 
        'sm': '640px',
        'md': '768px',
        'mdup':'890px',
        'lg': '1024px',
        'lgup':'1200px',
        'xl': '1280px',
        '2xl': '1536px',
      },
      
    },
  },
  plugins: [],
};
