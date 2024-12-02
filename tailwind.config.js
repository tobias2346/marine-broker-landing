/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      width : {
        '97' : '400px',
        '98' : '425px',
        '99' : '450px',
        '100' : '500px',
        '101' : '600px',
        '102' : '650px',
        '103' : '700px',
        '104' : '750px'
      },
      height : {
        '97' : '400px',
        '98' : '425px',
        '99' : '450px',
        '100' : '500px',
        '101' : '600px',
        '102' : '650px',
        '103' : '700px',
        '104' : '750px'
      },
      colors : {
        'primary' : '#481AA1',
        'secondary' : '#000000',
        'third' : '#FFFFFF',
        'mb-gray' : '#2F2F2F'
      },
      fontSize : {
        'xxs' : '0.70rem',
        'xxxs' : '0.60rem'
      },
      screens: {
        '3xl': '1800px'
      },
    },
  },
  plugins: [],
};
