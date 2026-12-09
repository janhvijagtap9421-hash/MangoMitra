import Ionicons from '@expo/vector-icons/Ionicons';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { images, type ImageKey } from '@/constants/images';
import { colors } from '@/theme';
import type { IconName } from '@/types';

interface SmartImageProps {
  imageKey?: ImageKey;
  uri?: string;
  style?: StyleProp<ViewStyle>;
  /** Icon for the illustrated placeholder when no image is available */
  fallbackIcon?: IconName;
  accessibilityLabel?: string;
}

/** Bundled image, picked photo, or a styled placeholder – always the same footprint */
export function SmartImage({ imageKey, uri, style, fallbackIcon = 'leaf', accessibilityLabel }: SmartImageProps) {
  const source = uri ? { uri } : imageKey ? images[imageKey] : null;

  if (!source) {
    return (
      <LinearGradient colors={[colors.primaryLight, colors.primaryDark]} style={[styles.fallback, style]}>
        <View style={styles.circle}>
          <Ionicons name={fallbackIcon} size={28} color={colors.white} />
        </View>
      </LinearGradient>
    );
  }

  return (
    <Image
      source={source}
      style={[styles.img, style as object]}
      contentFit="cover"
      transition={200}
      accessibilityLabel={accessibilityLabel}
    />
  );
}

const styles = StyleSheet.create({
  img: { backgroundColor: colors.primarySoft },
  fallback: { alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  circle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(255,255,255,0.16)',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
