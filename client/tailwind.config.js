/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Arial', 'system-ui', 'sans-serif'],
        heading: ['Poppins', 'sans-serif'],
        body: ['Inter', 'DM Sans', 'sans-serif'],
      },
      colors: {
        brand: {
          'deep-teal': '#276578',
          'medium-teal': '#3A7A8C',
          'light-teal': '#5A9AAC',
          'orange': '#E5A33A',
          'pale-blue': '#E8F4F8',
          'light-cyan': '#B5D5E2',
        },
        // 9 Vectors Colors - Assets
        vector: {
          'market': '#1E5A6B',
          'people': '#2A7A8C',
          'finance': '#1B6B5C',
          // Processes
          'strategy': '#E5A33A',
          'operations': '#3D8B9D',
          'execution': '#4A9660',
          // Structures
          'expectations': '#5C6B8A',
          'governance': '#4A5568',
          'entity': '#6B5B7A',
        },
        text: {
          primary: '#333333',
          secondary: '#666666',
          muted: '#808080',
        },
        neutral: {
          charcoal: '#2C2C2C',
          slate: '#5A7684',
        },
        primary: {
          teal: '#1E6B8C',
          cyan: '#A8D8E8',
        }
      },
      backgroundImage: {
        'page-gradient': 'linear-gradient(135deg, #E8F4F8 0%, #B5D5E2 100%)',
        'teal-gradient': 'linear-gradient(135deg, #276578 0%, #3A7A8C 100%)',
        'orange-gradient': 'linear-gradient(135deg, #d49030 0%, #E5A33A 100%)',
      },
      boxShadow: {
        'card': '0 2px 8px rgba(39, 101, 120, 0.08)',
        'card-hover': '0 4px 20px rgba(39, 101, 120, 0.12)',
        'teal-glow': '0 4px 14px rgba(39, 101, 120, 0.3)',
        'orange-glow': '0 4px 14px rgba(229, 163, 58, 0.25)',
      },
    },
  },
  plugins: [],
}
