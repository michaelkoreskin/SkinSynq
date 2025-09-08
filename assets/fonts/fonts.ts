// Font configuration for custom fonts
// To use Black Mango font, add the font file (BlackMango.ttf or BlackMango.otf) to this directory
// and update the font loading configuration below

export const customFonts = {
  'BlackMango': require('./BlackMango.ttf'), // Add the actual font file here
};

// Fallback configuration for when font file is not available
export const fontFallbacks = {
  'BlackMango': 'Georgia', // Serif fallback that matches the brand aesthetic
};