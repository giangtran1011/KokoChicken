export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Màu vàng lấy từ logo Koko Chicken (#EBB725 = brand-500).
        brand: {
          50: '#FEFAEB',
          100: '#FDF1C8',
          200: '#FAE28E',
          300: '#F6CE52',
          400: '#F0C033',
          500: '#EBB725',
          600: '#CB8E14',
          700: '#A26713',
          800: '#855117',
          900: '#714318',
          950: '#412209',
        },
      },
    },
  },
  plugins: [],
};
