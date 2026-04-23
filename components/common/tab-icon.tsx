import { useEffect } from "react";
import { Image, ImageSourcePropType, Text, View } from "react-native";
import {
  createAnimatedComponent,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";

type TabIconProps = {
  source: ImageSourcePropType;
  focused: boolean;
  title: string;
};

const AnimatedView = createAnimatedComponent(View);
const AnimatedText = createAnimatedComponent(Text);

const SPRING_CONFIG = { damping: 14, stiffness: 180, mass: 0.8 };

const TabIcon = ({ source, focused, title }: TabIconProps) => {
  const progress = useSharedValue(focused ? 1 : 0);

  useEffect(() => {
    progress.value = withSpring(focused ? 1 : 0, SPRING_CONFIG);
  }, [focused, progress]);

  const indicatorStyle = useAnimatedStyle(() => ({
    width: interpolate(progress.value, [0, 1], [0, 28]),
    opacity: progress.value,
  }));

  const iconStyle = useAnimatedStyle(() => ({
    transform: [{ scale: interpolate(progress.value, [0, 1], [0.88, 1.12]) }],
  }));

  const textStyle = useAnimatedStyle(() => ({
    opacity: interpolate(progress.value, [0, 1], [0.5, 1]),
    transform: [{ translateY: interpolate(progress.value, [0, 1], [4, 0]) }],
  }));

  return (
    <AnimatedView
      style={{ width: 72, alignItems: "center", justifyContent: "center" }}
    >
      <AnimatedView
        style={[
          indicatorStyle,
          {
            height: 3,
            borderRadius: 999,
            backgroundColor: "#AB8BFF",
            marginBottom: 7,
          },
        ]}
      />

      <AnimatedView style={iconStyle}>
        <Image
          source={source}
          resizeMode="contain"
          style={{
            width: 20,
            height: 20,
            tintColor: focused ? "#AB8BFF" : "#9CA4AB",
          }}
        />
      </AnimatedView>

      <AnimatedText
        numberOfLines={1}
        ellipsizeMode="tail"
        style={[
          textStyle,
          {
            marginTop: 4,
            textAlign: "center",
            fontSize: 10,
            fontWeight: "500",
            color: focused ? "#E8E8E8" : "#9CA4AB",
            width: 72,
          },
        ]}
      >
        {title}
      </AnimatedText>
    </AnimatedView>
  );
};

export default TabIcon;
