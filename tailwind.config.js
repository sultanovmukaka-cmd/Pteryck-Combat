import daisyui from 'daisyui'

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: { extend: {} },
  plugins: [daisyui],
  daisyui: {
    themes: [
      {
        bobo: {
          primary: '#ff8fab',
          secondary: '#4cc9a0',
          accent: '#ffd166',
          neutral: '#3d2c4d',
          'base-100': '#1e1b2e',
          'base-200': '#171525',
          'base-300': '#110f1c',
          info: '#5bc0eb',
          success: '#4cc9a0',
          warning: '#ffd166',
          error: '#ef476f',
        },
      },
    ],
  },
}
