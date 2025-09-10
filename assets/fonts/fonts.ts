// Font configuration for custom fonts
// To use Giaza font, add the font file (Giaza.ttf or Giaza.otf) to this directory
// and update the font loading configuration below

export const customFonts = {
  'Giaza': require('./Giaza.ttf'), // Add the actual Giaza font file here
  'BlackMango': require('./BlackMango.ttf'), // Keep for backward compatibility
};

// Fallback configuration for when font file is not available
export const fontFallbacks = {
  'Giaza': 'system-ui', // Modern sans-serif fallback that matches Giaza's condensed style
  'BlackMango': 'Georgia', // Serif fallback that matches the brand aesthetic
};