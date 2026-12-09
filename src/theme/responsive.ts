import { Dimensions, PixelRatio, useWindowDimensions } from 'react-native';

/** Design reference width (iPhone 11 / most Android phones ≈ 375–393dp) */
const BASE_WIDTH = 375;
/** Content never grows wider than this on tablets / web – keeps the phone design readable */
export const MAX_CONTENT_WIDTH = 760;

const clamp = (v: number, min: number, max: number) => Math.min(Math.max(v, min), max);

function widthFactor(width: number) {
  const usable = Math.min(width, MAX_CONTENT_WIDTH);
  // Small phones shrink a little, tablets grow a little – never extreme
  return clamp(usable / BASE_WIDTH, 0.86, 1.22);
}

const initialWidth = Dimensions.get('window').width;

/**
 * Moderate scale – scales a size by a fraction of the screen-width ratio.
 * Used for fonts, paddings, icon sizes so they feel right on 320dp → tablet.
 */
export function ms(size: number, factor = 0.5, width = initialWidth) {
  const scaled = size * widthFactor(width);
  return PixelRatio.roundToNearestPixel(size + (scaled - size) * factor);
}

/** Full linear scale – for things that should track screen width closely */
export function s(size: number, width = initialWidth) {
  return PixelRatio.roundToNearestPixel(size * widthFactor(width));
}

export interface ResponsiveInfo {
  width: number;
  height: number;
  /** Width actually available for content (capped on tablets) */
  contentWidth: number;
  isSmallPhone: boolean;
  isTablet: boolean;
  isLandscape: boolean;
  /** Horizontal screen padding */
  gutter: number;
  /** Suggested number of columns for card grids */
  gridColumns: number;
  /** Suggested number of tool tiles per row */
  toolColumns: number;
  ms: (size: number, factor?: number) => number;
}

/** Live responsive values – re-renders on rotation / window resize */
export function useResponsive(): ResponsiveInfo {
  const { width, height } = useWindowDimensions();
  const isTablet = Math.min(width, height) >= 600;
  const isSmallPhone = width < 360;
  const gutter = isTablet ? 28 : isSmallPhone ? 14 : 18;
  const contentWidth = Math.min(width, MAX_CONTENT_WIDTH);
  const inner = contentWidth - gutter * 2;

  return {
    width,
    height,
    contentWidth,
    isSmallPhone,
    isTablet,
    isLandscape: width > height,
    gutter,
    gridColumns: inner >= 640 ? 3 : 2,
    toolColumns: inner >= 560 ? 8 : 4,
    ms: (size: number, factor = 0.5) => ms(size, factor, width),
  };
}

/** Width of one item in a wrapping grid */
export function gridItemWidth(containerWidth: number, columns: number, gap: number) {
  return Math.floor((containerWidth - gap * (columns - 1)) / columns);
}
