import { ScrollView, type ScrollViewProps, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type ScreenLayoutProps = ScrollViewProps & {
  children: React.ReactNode;
  scrollable?: boolean;
};

export const ScreenLayout = ({
  children,
  scrollable = true,
  ...scrollViewProps
}: ScreenLayoutProps) => {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "transparent" }}>
      {scrollable ? (
        <ScrollView
          style={{ flex: 1, backgroundColor: "transparent" }}
          contentContainerStyle={{ paddingBottom: 8 }}
          {...scrollViewProps}
        >
          {children}
        </ScrollView>
      ) : (
        <View style={{ flex: 1 }}>{children}</View>
      )}
    </SafeAreaView>
  );
};
