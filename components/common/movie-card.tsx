import { Image, Pressable, Text, View } from "react-native";

const TMDB_IMAGE_BASE = "https://image.tmdb.org/t/p/w500";

interface MovieCardProps {
  movie: Movie;
  onPress: () => void;
}

const MovieCard = ({ movie, onPress }: MovieCardProps) => {
  const rating = movie.vote_average?.toFixed(1) ?? "—";
  const posterUri = movie.poster_path
    ? `${TMDB_IMAGE_BASE}${movie.poster_path}`
    : null;

  return (
    <Pressable
      onPress={onPress}
      className="flex-1 m-1.5 rounded-xl overflow-hidden active:opacity-80"
      style={{ aspectRatio: 2 / 3 }}
    >
      {posterUri ? (
        <Image
          source={{ uri: posterUri }}
          style={{ position: "absolute", width: "100%", height: "100%" }}
          resizeMode="cover"
        />
      ) : (
        <View className="flex-1 bg-zinc-800 items-center justify-center">
          <Text className="text-zinc-500 text-xs">Sem imagem</Text>
        </View>
      )}
      <View
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          backgroundColor: "rgba(3,0,20,0.88)",
          padding: 8,
        }}
      >
        <Text className="text-white text-xs font-semibold" numberOfLines={2}>
          {movie.title}
        </Text>
        <Text className="text-accent text-xs mt-1">★ {rating}</Text>
      </View>
    </Pressable>
  );
};

export default MovieCard;
