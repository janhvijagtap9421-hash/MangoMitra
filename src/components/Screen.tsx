import { BottomTabBarHeightContext } from 'expo-router/js-tabs';
import { useContext, type ReactElement, type ReactNode, type RefObject } from 'react';
import {
  ScrollView,
  StyleSheet,
  View,
  type RefreshControlProps,
  type ScrollViewInstance,
  type ScrollViewProps,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets, type Edge } from 'react-native-safe-area-context';
import { colors, MAX_CONTENT_WIDTH, useResponsive } from '@/theme';
import { OfflineBanner } from './OfflineBanner';

interface ScreenProps {
  children: ReactNode;
  /** Fixed content rendered above the scroll area (e.g. a Header) */
  header?: ReactNode;
  /** Fixed content rendered below the scroll area (e.g. a CTA button) */
  footer?: ReactNode;
  scroll?: boolean;
  edges?: Edge[];
  contentStyle?: StyleProp<ViewStyle>;
  background?: string;
  refreshControl?: ReactElement<RefreshControlProps>;
  scrollRef?: RefObject<ScrollViewInstance | null>;
  scrollProps?: ScrollViewProps;
  /** Remove horizontal padding (for edge-to-edge content) */
  noGutter?: boolean;
  showOfflineBanner?: boolean;
}

/**
 * Base layout for every screen:
 * safe-area aware, centered with a max width on tablets / web, consistent gutters.
 */
export function Screen({
  children,
  header,
  footer,
  scroll = true,
  edges = ['top'],
  contentStyle,
  background = colors.background,
  refreshControl,
  scrollRef,
  scrollProps,
  noGutter,
  showOfflineBanner = true,
}: ScreenProps) {
  const { gutter } = useResponsive();
  const padH = noGutter ? 0 : gutter;
  const insets = useSafeAreaInsets();
  // Inside the tab navigator the tab bar already handles the bottom inset
  const inTabs = useContext(BottomTabBarHeightContext) !== undefined;
  const bottomInset = inTabs || edges.includes('bottom') ? 0 : insets.bottom;

  return (
    <SafeAreaView edges={edges} style={[styles.safe, { backgroundColor: background }]}>
      {header ? <View style={[styles.constrain, { paddingHorizontal: padH }]}>{header}</View> : null}
      {showOfflineBanner ? (
        <View style={[styles.constrain, { paddingHorizontal: padH }]}>
          <OfflineBanner />
        </View>
      ) : null}
      {scroll ? (
        <ScrollView
          ref={scrollRef}
          style={styles.flex}
          contentContainerStyle={[styles.scrollContent, !footer && { paddingBottom: 28 + bottomInset }]}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          refreshControl={refreshControl}
          {...scrollProps}
        >
          <View style={[styles.constrain, { paddingHorizontal: padH }, contentStyle]}>{children}</View>
        </ScrollView>
      ) : (
        <View style={[styles.flex, styles.constrain, { paddingHorizontal: padH }, contentStyle]}>{children}</View>
      )}
      {footer ? (
        <View style={[styles.constrain, { paddingHorizontal: padH, paddingBottom: bottomInset }]}>{footer}</View>
      ) : null}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  flex: { flex: 1 },
  constrain: { width: '100%', maxWidth: MAX_CONTENT_WIDTH, alignSelf: 'center' },
  scrollContent: { paddingBottom: 28 },
});
