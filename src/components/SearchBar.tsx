import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { useLanguage } from '@/context/LanguageContext';
import { colors, fontSize, ms, radius, shadow, spacing } from '@/theme';
import { fontFamily } from '@/theme/fonts';

interface SearchBarProps {
  value: string;
  onChangeText: (v: string) => void;
  placeholder: string;
  onMicPress?: () => void;
}

export function SearchBar({ value, onChangeText, placeholder, onMicPress }: SearchBarProps) {
  const { language } = useLanguage();
  return (
    <View style={[styles.wrap, shadow(1)]}>
      <Ionicons name="search-outline" size={ms(20)} color={colors.textMuted} />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.textMuted}
        style={[styles.input, { fontFamily: fontFamily(language ?? 'en') }]}
        returnKeyType="search"
        autoCorrect={false}
      />
      {value ? (
        <Pressable onPress={() => onChangeText('')} hitSlop={8} accessibilityLabel="Clear search">
          <Ionicons name="close-circle" size={ms(20)} color={colors.textMuted} />
        </Pressable>
      ) : (
        <Pressable onPress={onMicPress} hitSlop={8} accessibilityLabel="Voice search">
          <Ionicons name="mic-outline" size={ms(20)} color={colors.textMuted} />
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.lg,
    height: ms(50),
    gap: spacing.sm,
  },
  input: { flex: 1, fontSize: fontSize.md, color: colors.text, paddingVertical: 0 },
});
