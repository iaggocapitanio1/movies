import { useRouter } from "expo-router";
import { Image, View } from "react-native";

import { ScreenLayout } from "@/components/common/screen-layout";
import SearchBar from "@/components/common/search-bar";
import { icons } from "@/constants/icons";
import { Routes } from "@/constants/routes";

export default function Index() {
  const router = useRouter();

  return (
    <ScreenLayout>
      <View className="flex-1 px-5">
        <Image source={icons.logo} className="w-12 h-10 mt-20 mx-auto mb-5" />
        <View className="flex-1">
          <SearchBar onPress={() => router.push(Routes.SEARCH)} />
        </View>
      </View>
    </ScreenLayout>
  );
}
