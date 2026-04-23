import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { FlatList, Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { MOCK_MOVIES, type Movie } from "@/constants/movies";

const MovieCard = ({
  movie,
  onPress,
}: {
  movie: Movie;
  onPress: () => void;
}) => (
  <Pressable
    onPress={onPress}
    className="mb-3 rounded-2xl border border-zinc-800 bg-zinc-900 p-4 active:opacity-70"
  >
    <View className="flex-row items-center justify-between">
      <View className="flex-1">
        <Text className="text-base font-semibold text-white">
          {movie.title}
        </Text>
        <Text className="mt-1 text-xs text-zinc-500">
          {movie.genre} • {movie.year}
        </Text>
      </View>
      <View className="ml-4 rounded-lg bg-zinc-800 px-3 py-1">
        <Text className="text-sm font-bold text-accent">★ {movie.rating}</Text>
      </View>
    </View>
    <Text className="mt-3 text-sm leading-5 text-zinc-400" numberOfLines={2}>
      {movie.overview}
    </Text>
  </Pressable>
);

const ListHeader = () => (
  <View className="pb-4 pt-8">
    <View className="mb-6 self-start rounded-full border border-zinc-800 bg-zinc-900 px-4 py-2">
      <Text className="text-xs font-medium uppercase tracking-[2px] text-zinc-400">
        Filmes
      </Text>
    </View>
    <Text className="text-4xl font-bold leading-tight text-white">
      Discover your{"\n"}next favorite movie
    </Text>
    <Text className="mt-4 max-w-[320px] text-base leading-7 text-zinc-400">
      Toque em um filme para ver os detalhes.
    </Text>
    <Text className="mb-3 mt-8 text-base font-semibold text-white">
      Em destaque
    </Text>
  </View>
);

export default function Index() {
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-zinc-950">
      <StatusBar style="light" />
      <FlatList
        data={MOCK_MOVIES}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 24 }}
        ListHeaderComponent={<ListHeader />}
        renderItem={({ item }) => (
          <MovieCard
            movie={item}
            onPress={() =>
              router.push({ pathname: "/movie/[id]", params: { id: item.id } })
            }
          />
        )}
      />
    </SafeAreaView>
  );
}
