import Ionicons from '@expo/vector-icons/Ionicons';
import * as Haptics from 'expo-haptics';
import type { BottomTabBarProps } from 'expo-router/js-tabs';
import { useEffect, useState } from 'react';
import { Keyboard, Platform, Pressable, StyleSheet, View } from 'react-native';
import { useI18n } from '@/i18n';
import type { TranslationKey } from '@/i18n/en';
import { colors, MAX_CONTENT_WIDTH, ms, radius, shadow, spacing } from '@/theme';
import type { IconName } from '@/types';
import { AppText } from './AppText';

const TABS: Record<string, { label: TranslationKey; icon: IconName; iconActive: IconName }> = {
  home: { label: 'tab_home', icon: 'home-outline', iconActive: 'home' },
  guide: { label: 'tab_guide', icon: 'book-outline', iconActive: 'book' },
  scan: { label: 'tab_scan', icon: 'scan-outline', iconActive: 'scan' },
  assistant: { label: 'tab_assistant', icon: 'chatbubbles-outline', iconActive: 'chatbubbles' },
  profile: { label: 'tab_profile', icon: 'person-outline', iconActive: 'person' },
};

/** Custom bottom bar: rounded white bar with a raised green Scan button in the middle */
export function TabBar({ state, emitter, navigateToTab, insets }: BottomTabBarProps) {
  const { t } = useI18n();
  const [keyboardOpen, setKeyboardOpen] = useState(false);

  // Android resizes the window for the keyboard – hide the bar so it doesn't float above it
  useEffect(() => {
    if (Platform.OS !== 'android') return;
    const show = Keyboard.addListener('keyboardDidShow', () => setKeyboardOpen(true));
    const hide = Keyboard.addListener('keyboardDidHide', () => setKeyboardOpen(false));
    return () => {
      show.remove();
      hide.remove();
    };
  }, []);

  if (keyboardOpen) return null;

  const fab = ms(58);

  return (
    <View style={[styles.outer, shadow(2), { paddingBottom: Math.max(insets.bottom, spacing.sm) }]}>
      <View style={styles.row}>
        {state.routes.map((route, index) => {
          const cfg = TABS[route.name];
          if (!cfg) return null;
          const focused = index === state.index;
          const isScan = route.name === 'scan';

          const onPress = () => {
            if (Platform.OS !== 'web') Haptics.selectionAsync().catch(() => {});
            const event = emitter.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
            if (!focused && !event.defaultPrevented) navigateToTab(route.key);
          };

          if (isScan) {
            return (
              <Pressable
                key={route.key}
                onPress={onPress}
                style={styles.item}
                accessibilityRole="tab"
                accessibilityState={{ selected: focused }}
                accessibilityLabel={t(cfg.label)}
              >
                <View style={[styles.fab, shadow(2), { width: fab, height: fab, borderRadius: fab / 2, marginTop: -fab / 2 }]}>
                  <Ionicons name="scan" size={fab * 0.44} color={colors.white} />
                </View>
                <AppText
                  variant="caption"
                  weight={focused ? 'semibold' : 'medium'}
                  color={focused ? colors.primary : colors.textMuted}
                  numberOfLines={1}
                  style={styles.label}
                >
                  {t(cfg.label)}
                </AppText>
              </Pressable>
            );
          }

          return (
            <Pressable
              key={route.key}
              onPress={onPress}
              style={styles.item}
              accessibilityRole="tab"
              accessibilityState={{ selected: focused }}
              accessibilityLabel={t(cfg.label)}
            >
              <View style={[styles.iconWrap, focused && styles.iconWrapActive]}>
                <Ionicons
                  name={focused ? cfg.iconActive : cfg.icon}
                  size={ms(21)}
                  color={focused ? colors.primary : colors.textMuted}
                />
              </View>
              <AppText
                variant="caption"
                weight={focused ? 'semibold' : 'medium'}
                color={focused ? colors.primary : colors.textMuted}
                numberOfLines={1}
                style={styles.label}
              >
                {t(cfg.label)}
              </AppText>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  outer: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    paddingTop: spacing.xs,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    width: '100%',
    maxWidth: MAX_CONTENT_WIDTH,
    alignSelf: 'center',
  },
  item: { flex: 1, alignItems: 'center', justifyContent: 'flex-end', paddingTop: 4, minHeight: 52 },
  iconWrap: {
    width: ms(46),
    height: ms(30),
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrapActive: { backgroundColor: colors.primarySoft },
  fab: {
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 4,
    borderColor: colors.surface,
  },
  label: { marginTop: 2, paddingHorizontal: 2 },
});
