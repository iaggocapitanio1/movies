import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, Text, View } from "react-native";

import MovieCard from "@/components/common/movie-card";
import { ScreenLayout } from "@/components/common/screen-layout";
import SearchBar from "@/components/common/search-bar";
import { useMovies } from "@/services/queries";

export default function Search() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedQuery(query), 400);
    return () => clearTimeout(timer);
  }, [query]);

  const { data: movies, isLoading, error } = useMovies(debouncedQuery);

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
          <View className="mt-16 mb-4">
            <SearchBar placeholder="Buscar filmes..." onChangeText={setQuery} />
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
            {!isLoading && (movies?.length ?? 0) > 0 && (
              <Text className="text-white font-semibold text-base mt-6 mb-3">
                Resultados para "{debouncedQuery}"
              </Text>
            )}
            {!isLoading && !!debouncedQuery && movies?.length === 0 && (
              <Text className="text-zinc-400 mt-10 text-center">
                Nenhum resultado encontrado.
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
