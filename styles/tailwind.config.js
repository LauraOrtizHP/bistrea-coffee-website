// Configuración de Tailwind para Bistrea (antes estaba dentro de cada HTML).
// Después de cambiar clases en los HTML, regenera el CSS con:
//   ./scripts/build-css.sh
module.exports = {
  content: ['./index.html', './tratamientodedatos/index.html'],
  theme: {
    extend: {
      colors: {
        bistrea: {
          cream: '#F9F5F0',   // Fondo crema
          brown: '#4A3B32',   // Café oscuro
          gold: '#D4AF37',    // Dorado
          orange: '#D97746',  // Naranja marca
          light: '#FFFDF9'    // Blanco cálido
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      },
      boxShadow: {
        'golden-glow': '0 0 15px rgba(212, 175, 55, 0.4)',
      }
    }
  }
};
