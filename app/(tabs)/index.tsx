import { useRouter } from "expo-router";
import {
  ActivityIndicator,
  Dimensions,
  FlatList,
  Image,
  Text,
  View,
} from "react-native";

import MovieCard from "@/components/common/movie-card";
import { ScreenLayout } from "@/components/common/screen-layout";
import SearchBar from "@/components/common/search-bar";
import { icons } from "@/constants/icons";
import { Routes } from "@/constants/routes";
import { useMovies } from "@/services/queries";

const SCREEN_WIDTH = Dimensions.get("window").width;
const TMDB_BACKDROP_BASE = "https://image.tmdb.org/t/p/w780";

export default function Index() {
  const router = useRouter();
  const { data: movies, isLoading, error } = useMovies("");

  const hero = movies?.[0];
  const heroUri = hero?.backdrop_path
    ? `${TMDB_BACKDROP_BASE}${hero.backdrop_path}`
    : null;

  return (
    <ScreenLayout scrollable={false}>
      <FlatList
        data={movies}
        keyExtractor={(item) => String(item.id)}
        numColumns={2}
        contentContainerStyle={{ paddingHorizontal: 8, paddingBottom: 100 }}
        columnWrapperStyle={{ gap: 0 }}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View>
            <Image
              source={icons.logo}
              className="w-12 h-10 mt-16 mx-auto mb-4"
            />
            <View className="px-2 mb-4">
              <SearchBar onPress={() => router.push(Routes.SEARCH)} />
            </View>
            {isLoading && (
              <ActivityIndicator
                size="large"
                color="#ab8bff"
                className="mt-10"
              />
            )}
            {error && (
              <Text className="text-red-500 mt-4 text-center">
                {error.message}
              </Text>
            )}
            {heroUri && !isLoading && (
              <View className="mb-4 rounded-2xl overflow-hidden mx-2">
                <Image
                  source={{ uri: heroUri }}
                  style={{ width: SCREEN_WIDTH - 32, height: 200 }}
                  resizeMode="cover"
                />
                <View
                  style={{
                    position: "absolute",
                    bottom: 0,
                    left: 0,
                    right: 0,
                    backgroundColor: "rgba(3,0,20,0.85)",
                    padding: 12,
                  }}
                >
                  <Text className="text-white font-bold text-base">
                    {hero?.title}
                  </Text>
                  <Text className="text-accent text-xs mt-1">
                    ★ {hero?.vote_average?.toFixed(1)}
                  </Text>
                </View>
              </View>
            )}
            {!isLoading && !error && (
              <Text className="text-white font-semibold text-base px-2 mb-2">
                Populares
              </Text>
            )}
          </View>
        }
        renderItem={({ item }) => (
          <MovieCard
            movie={item}
            onPress={() => router.push(`/movie/${item.id}`)}
          />
        )}
      />
    </ScreenLayout>
  );
}
