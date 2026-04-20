import { Text as RNText, TextStyle, StyleSheet } from 'react-native';
import { colors, fontSize, fontWeight } from '../lib/theme';

type Variant = 'heading' | 'subheading' | 'body' | 'label' | 'caption';
type Color = keyof typeof colors;

type Props = {
  children: React.ReactNode;
  variant?: Variant;
  color?: Color;
  bold?: boolean;
  center?: boolean;
  style?: TextStyle;
};

export default function Text({
  children,
  variant = 'body',
  color,
  bold,
  center,
  style,
}: Props) {
  return (
    <RNText
      style={[
        styles.base,
        styles[variant],
        color ? { color: colors[color] } : undefined,
        bold ? { fontWeight: fontWeight.bold } : undefined,
        center ? { textAlign: 'center' } : undefined,
        style,
      ]}
    >
      {children}
    </RNText>
  );
}

const styles = StyleSheet.create({
  base: {
    color: colors.textPrimary,
  },
  heading: {
    fontSize: fontSize['2xl'],
    fontWeight: fontWeight.bold,
    letterSpacing: -0.5,
  },
  subheading: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.semibold,
  },
  body: {
    fontSize: fontSize.md,
    fontWeight: fontWeight.regular,
    lineHeight: 24,
  },
  label: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.medium,
  },
  caption: {
    fontSize: fontSize.xs,
    fontWeight: fontWeight.regular,
    color: colors.textSecondary,
  },
});
