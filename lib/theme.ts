export const colors = {
  // Primary — deep crimson, like wax seals and royal decrees
  primary: '#8B1A1A',
  primaryLight: '#B94A59',
  primaryDark: '#5C1320',

  // Accent — antique gold, like illuminated manuscripts and coins
  accent: '#B5770D',
  accentLight: '#E4A52A',
  accentDark: '#7A4F00',

  // Secondary — aged navy, like old maps and royal ink
  secondary: '#1E3A5F',
  secondaryLight: '#3B6EA8',

  // Feedback
  success: '#2D6A4F',
  error: '#C0392B',

  // Surfaces — warm parchment and cream
  background: '#F7F0E3',
  surface: '#FFFDF7',
  surfaceWarm: '#F2E8D5',

  // Borders
  border: '#DDD0B8',
  borderDark: '#C4AE8A',

  white: '#FFFFFF',

  // Text — dark ink tones
  textPrimary: '#2C1810',
  textSecondary: '#8B6548',
  textDisabled: '#C4AE8A',
  textOnPrimary: '#FFF8EE',
  textOnAccent: '#2C1810',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
} as const;

export const fontSize = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 20,
  xl: 24,
  '2xl': 30,
  '3xl': 36,
} as const;

export const fontWeight = {
  regular: '400' as const,
  medium: '500' as const,
  semibold: '600' as const,
  bold: '700' as const,
};

export const borderRadius = {
  sm: 4,
  md: 8,
  lg: 16,
  full: 9999,
} as const;

export const shadow = {
  sm: {
    shadowColor: '#2C1810',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 2,
    elevation: 1,
  },
  md: {
    shadowColor: '#2C1810',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
    elevation: 3,
  },
} as const;
