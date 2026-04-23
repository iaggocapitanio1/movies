import { useLocalSearchParams, useRouter } from "expo-router";
import { Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { MOCK_MOVIES } from "@/constants/movies";

// import { icons } from "@/constants/icons";
// // import { fetchMovieDetails } from "@/services/api";
// // import useFetch from "@/services/usefetch";

// interface MovieInfoProps {
//   label: string;
//   value?: string | number | null;
// }

// const MovieInfo = ({ label, value }: MovieInfoProps) => (
//   <View className="flex-col items-start justify-center mt-5">
//     <Text className="text-light-200 font-normal text-sm">{label}</Text>
//     <Text className="text-light-100 font-bold text-sm mt-2">
//       {value || "N/A"}
//     </Text>
//   </View>
// );

// const Details = () => {
//   const router = useRouter();
//   const { id } = useLocalSearchParams();

//   const { data: movie, loading } = useFetch(() =>
//     fetchMovieDetails(id as string),
//   );

//   if (loading)
//     return (
//       <SafeAreaView className="bg-primary flex-1">
//         <ActivityIndicator />
//       </SafeAreaView>
//     );

//   return (
//     <View className="bg-primary flex-1">
//       <ScrollView contentContainerStyle={{ paddingBottom: 80 }}>
//         <View>
//           <Image
//             source={{
//               uri: `https://image.tmdb.org/t/p/w500${movie?.poster_path}`,
//             }}
//             className="w-full h-[550px]"
//             resizeMode="stretch"
//           />

//           <TouchableOpacity className="absolute bottom-5 right-5 rounded-full size-14 bg-white flex items-center justify-center">
//             <Image
//               source={icons.play}
//               className="w-6 h-7 ml-1"
//               resizeMode="stretch"
//             />
//           </TouchableOpacity>
//         </View>

//         <View className="flex-col items-start justify-center mt-5 px-5">
//           <Text className="text-white font-bold text-xl">{movie?.title}</Text>
//           <View className="flex-row items-center gap-x-1 mt-2">
//             <Text className="text-light-200 text-sm">
//               {movie?.release_date?.split("-")[0]} •
//             </Text>
//             <Text className="text-light-200 text-sm">{movie?.runtime}m</Text>
//           </View>

//           <View className="flex-row items-center bg-dark-100 px-2 py-1 rounded-md gap-x-1 mt-2">
//             <Image source={icons.star} className="size-4" />

//             <Text className="text-white font-bold text-sm">
//               {Math.round(movie?.vote_average ?? 0)}/10
//             </Text>

//             <Text className="text-light-200 text-sm">
//               ({movie?.vote_count} votes)
//             </Text>
//           </View>

//           <MovieInfo label="Overview" value={movie?.overview} />
//           <MovieInfo
//             label="Genres"
//             value={movie?.genres?.map((g) => g.name).join(" • ") || "N/A"}
//           />

//           <View className="flex flex-row justify-between w-1/2">
//             <MovieInfo
//               label="Budget"
//               value={`$${(movie?.budget ?? 0) / 1_000_000} million`}
//             />
//             <MovieInfo
//               label="Revenue"
//               value={`$${Math.round(
//                 (movie?.revenue ?? 0) / 1_000_000,
//               )} million`}
//             />
//           </View>

//           <MovieInfo
//             label="Production Companies"
//             value={
//               movie?.production_companies?.map((c) => c.name).join(" • ") ||
//               "N/A"
//             }
//           />
//         </View>
//       </ScrollView>

//       <TouchableOpacity
//         className="absolute bottom-5 left-0 right-0 mx-5 bg-accent rounded-lg py-3.5 flex flex-row items-center justify-center z-50"
//         onPress={router.back}
//       >
//         <Image
//           source={icons.arrow}
//           className="size-5 mr-1 mt-0.5 rotate-180"
//           tintColor="#fff"
//         />
//         <Text className="text-white font-semibold text-base">Go Back</Text>
//       </TouchableOpacity>
//     </View>
//   );
// };

const Details = () => {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const movie = MOCK_MOVIES.find((m) => String(m.id) === String(id));

  return (
    <SafeAreaView className="flex-1 bg-zinc-950">
      <ScrollView contentContainerStyle={{ padding: 24 }}>
        <Pressable
          onPress={() =>
            router.canGoBack() ? router.back() : router.replace("/")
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

export default Details;
