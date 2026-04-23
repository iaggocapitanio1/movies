import {
    Image,
    ImageProps,
    ImageSourcePropType,
    ImageStyle,
    StyleProp,
} from "react-native";

type IconProps = {
  source: ImageSourcePropType;
  size?: number;
  width?: number;
  height?: number;
  style?: StyleProp<ImageStyle>;
} & Omit<ImageProps, "source">;

export function Icon({
  source,
  size = 24,
  width,
  height,
  style,
  ...props
}: IconProps) {
  return (
    <Image
      source={source}
      style={[
        {
          width: width ?? size,
          height: height ?? size,
          resizeMode: "contain",
        },
        style,
      ]}
      {...props}
    />
  );
}
