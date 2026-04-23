import { Image, TextInput, View } from "react-native";

import { icons } from "@/constants/icons";

interface SearchBarProps {
  placeholder?: string;
  onChangeText?: (text: string) => void;
  onPress?: () => void;
}

const SearchBar = ({
  placeholder = "Search",
  onChangeText,
  onPress,
}: SearchBarProps) => {
  return (
    <View className="flex-row items-center bg-dark-200 rounded-full px-4 py-2">
      <Image
        source={icons.search}
        className="size-5"
        resizeMode="contain"
        tintColor="tint"
      />
      <View className="flex-1 ml-2">
        <TextInput
          placeholder={placeholder}
          placeholderTextColor="tint"
          className="flex-1 ml-2 text-white"
          onChangeText={onChangeText}
          onPress={onPress}
        />
      </View>
    </View>
  );
};

export default SearchBar;
