import Ionicons from '@expo/vector-icons/Ionicons';
import { useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { useLanguage } from '@/context/LanguageContext';
import { colors, fontSize, ms, spacing } from '@/theme';
import { fontFamily } from '@/theme/fonts';
import { AppText } from './AppText';

interface StepperProps {
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
  step?: number;
  suffix?: string;
}

/** "– 1 pcs +" control from the design; the number is also editable by typing */
export function Stepper({ value, onChange, min = 0, max = 100000, step = 1, suffix }: StepperProps) {
  const { language } = useLanguage();
  const [text, setText] = useState(String(value));

  // Keep the text box in sync when the value changes from outside (+/- buttons)
  const [prevValue, setPrevValue] = useState(value);
  if (value !== prevValue) {
    setPrevValue(value);
    setText(String(value));
  }

  const clamp = (v: number) => Math.min(max, Math.max(min, v));
  const commit = () => {
    const n = parseInt(text.replace(/[^0-9]/g, ''), 10);
    const next = Number.isFinite(n) ? clamp(n) : value;
    onChange(next);
    setText(String(next));
  };

  const btn = ms(30);
  return (
    <View style={styles.row}>
      <Pressable
        onPress={() => onChange(clamp(value - step))}
        disabled={value <= min}
        style={[styles.btn, { width: btn, height: btn, borderRadius: btn / 2 }, value <= min && styles.disabled]}
        accessibilityLabel="Decrease"
        hitSlop={6}
      >
        <Ionicons name="remove" size={ms(18)} color={colors.white} />
      </Pressable>
      <View style={styles.valueWrap}>
        <TextInput
          value={text}
          onChangeText={setText}
          onBlur={commit}
          onSubmitEditing={commit}
          keyboardType="number-pad"
          selectTextOnFocus
          style={[styles.input, { fontFamily: fontFamily(language ?? 'en', 'semibold') }]}
          accessibilityLabel="Value"
        />
        {suffix ? (
          <AppText variant="bodySm" color={colors.textMuted}>
            {suffix}
          </AppText>
        ) : null}
      </View>
      <Pressable
        onPress={() => onChange(clamp(value + step))}
        disabled={value >= max}
        style={[styles.btn, { width: btn, height: btn, borderRadius: btn / 2 }, value >= max && styles.disabled]}
        accessibilityLabel="Increase"
        hitSlop={6}
      >
        <Ionicons name="add" size={ms(18)} color={colors.white} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  btn: { backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
  disabled: { opacity: 0.35 },
  valueWrap: { flexDirection: 'row', alignItems: 'baseline', gap: 3, minWidth: ms(44), justifyContent: 'center' },
  input: {
    fontSize: fontSize.lg,
    color: colors.text,
    // Fixed width: web TextInputs otherwise default to ~20 characters wide
    width: ms(58),
    textAlign: 'center',
    paddingVertical: 0,
  },
});
