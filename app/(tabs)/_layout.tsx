import TabIcon from "@/components/common/tab-icon";
import { images } from "@/constants/images";
import { TAB_ROUTES } from "@/constants/routes";
import * as Haptics from "expo-haptics";
import { Tabs } from "expo-router";
import { Image, Platform, View } from "react-native";

const Layout = () => {
  return (
    <View className="flex-1 bg-primary">
      <Image source={images.bg} className="absolute w-full z-0" />
      <Tabs
        screenOptions={{
          headerShown: false,
          sceneStyle: { backgroundColor: "transparent" },
          tabBarShowLabel: false,
          tabBarHideOnKeyboard: true,
          animation: "fade",
          tabBarStyle: {
            position: "absolute",
            left: 12,
            right: 12,
            bottom: 12,
            height: 76,
            paddingTop: 10,
            paddingBottom: 10,
            paddingHorizontal: 8,
            backgroundColor: "#151312",
            borderTopWidth: 0,
            borderWidth: 1,
            borderColor: "#221F3D",
            borderRadius: 28,
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 6 },
            shadowOpacity: 0.08,
            shadowRadius: 12,
            elevation: Platform.OS === "android" ? 4 : 0,
          },
          tabBarItemStyle: {
            borderRadius: 20,
            marginHorizontal: 2,
          },
        }}
      >
        {TAB_ROUTES.map((route) => (
          <Tabs.Screen
            key={route.name}
            name={route.name}
            options={{
              title: route.title,
              tabBarIcon: ({ focused }) => (
                <TabIcon
                  source={route.icon}
                  focused={focused}
                  title={route.title}
                />
              ),
            }}
            listeners={{
              tabPress: () =>
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light),
            }}
          />
        ))}
      </Tabs>
    </View>
  );
};

export default Layout;
