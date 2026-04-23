import { useLocalSearchParams, useRouter } from "expo-router";
import { Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { MOCK_MOVIES } from "@/constants/movies";

const MovieDetails = () => {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const movie = MOCK_MOVIES.find((m) => String(m.id) === String(id));

  return (
    <SafeAreaView className="flex-1 bg-zinc-950">
      <ScrollView contentContainerStyle={{ padding: 24 }}>
        <Pressable
          onPress={() =>
            router.canGoBack() ? router.back() : router.replace("/(tabs)/index")
          }
          className="mb-6 self-start rounded-lg border border-zinc-800 bg-zinc-900 px-4 py-2"
        >
          <Text className="text-sm font-semibold text-white">← Voltar</Text>
        </Pressable>

        {movie ? (
          <>
            <Text className="text-3xl font-bold text-white">{movie.title}</Text>
            <Text className="mt-2 text-sm text-zinc-500">
              {movie.genre} • {movie.year} • {movie.duration}
            </Text>

            <View className="mt-3 self-start rounded-lg bg-zinc-800 px-3 py-1">
              <Text className="text-sm font-bold text-accent">
                ★ {movie.rating}
              </Text>
            </View>

            <View className="mt-6 rounded-2xl border border-zinc-800 bg-zinc-900 p-5">
              <Text className="text-xs font-medium uppercase tracking-widest text-zinc-500">
                Sinopse
              </Text>
              <Text className="mt-3 text-sm leading-6 text-zinc-300">
                {movie.overview}
              </Text>
            </View>

            <View className="mt-4 rounded-2xl border border-zinc-800 bg-zinc-900 p-5">
              <Text className="mb-3 text-xs font-medium uppercase tracking-widest text-zinc-500">
                Detalhes
              </Text>
              <View className="flex-row justify-between">
                <View>
                  <Text className="text-xs text-zinc-500">ID</Text>
                  <Text className="mt-1 text-sm font-semibold text-white">
                    #{movie.id}
                  </Text>
                </View>
                <View>
                  <Text className="text-xs text-zinc-500">Ano</Text>
                  <Text className="mt-1 text-sm font-semibold text-white">
                    {movie.year}
                  </Text>
                </View>
                <View>
                  <Text className="text-xs text-zinc-500">Duração</Text>
                  <Text className="mt-1 text-sm font-semibold text-white">
                    {movie.duration}
                  </Text>
                </View>
                <View>
                  <Text className="text-xs text-zinc-500">Nota</Text>
                  <Text className="mt-1 text-sm font-semibold text-white">
                    {movie.rating}
                  </Text>
                </View>
              </View>
            </View>
          </>
        ) : (
          <Text className="text-zinc-400">
            Filme com ID &ldquo;{id}&rdquo; não encontrado.
          </Text>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

export default MovieDetails;
