import { Dimensions, PixelRatio } from "react-native";

// Get the screen dimensions
const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("window");

// Determine the short and long dimensions
const [shortDimension, longDimension] =
  SCREEN_WIDTH < SCREEN_HEIGHT
    ? [SCREEN_WIDTH, SCREEN_HEIGHT]
    : [SCREEN_HEIGHT, SCREEN_WIDTH];

// Standard base dimensions used for calculation
const guidelineBaseWidth = 375;
const guidelineBaseHeight = 812;

/**
 * Calculates a scaled size based on the device's width.
 * @param size The size (in DP) you want to scale.
 * @returns The scaled size, rounded to the nearest physical pixel.
 */
export const scale = (size: number) =>
  Math.round(
    PixelRatio.roundToNearestPixel(
      (shortDimension / guidelineBaseWidth) * (size as number)
    )
  );

/**
 * Calculates a vertical scaled size based on the device's height.
 * @param size The size (in DP) you want to scale.
 * @returns The scaled size, rounded to the nearest physical pixel.
 */
export const verticalScale = (size: number) =>
  Math.round(
    PixelRatio.roundToNearestPixel(
      (longDimension / guidelineBaseHeight) * (size as number)
    )
  );
