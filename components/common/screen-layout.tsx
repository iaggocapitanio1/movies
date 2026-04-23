import { ScrollView, type ScrollViewProps } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type ScreenLayoutProps = ScrollViewProps & {
  children: React.ReactNode;
};

export const ScreenLayout = ({
  children,
  ...scrollViewProps
}: ScreenLayoutProps) => {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "transparent" }}>
      <ScrollView
        style={{ flex: 1, backgroundColor: "transparent" }}
        contentContainerStyle={{ paddingBottom: 8 }}
        {...scrollViewProps}
      >
        {children}
      </ScrollView>
    </SafeAreaView>
  );
};
