export interface Movie {
  id: number;
  title: string;
  genre: string;
  year: number;
  rating: number;
  overview: string;
  duration: string;
}

export const MOCK_MOVIES: Movie[] = [
  {
    id: 1,
    title: "Interstellar",
    genre: "Sci-Fi • Drama",
    year: 2014,
    rating: 8.7,
    overview:
      "Uma equipe de exploradores viaja por um buraco de minhoca no espaço na tentativa de garantir a sobrevivência da humanidade.",
    duration: "2h 49m",
  },
  {
    id: 2,
    title: "The Dark Knight",
    genre: "Ação • Crime",
    year: 2008,
    rating: 9,
    overview:
      "Quando o Coringa semeia o caos em Gotham City, Batman precisa enfrentar um dos maiores testes psicológicos e físicos de sua capacidade de combater a injustiça.",
    duration: "2h 32m",
  },
  {
    id: 3,
    title: "Inception",
    genre: "Sci-Fi • Thriller",
    year: 2010,
    rating: 8.8,
    overview:
      "Um ladrão que rouba segredos corporativos por meio da tecnologia de compartilhamento de sonhos recebe a tarefa inversa de plantar uma ideia na mente de um CEO.",
    duration: "2h 28m",
  },
  {
    id: 4,
    title: "The Shawshank Redemption",
    genre: "Drama",
    year: 1994,
    rating: 9.3,
    overview:
      "Dois homens presos criam laços ao longo dos anos, encontrando consolo e eventual redenção por meio de atos de decência comum.",
    duration: "2h 22m",
  },
  {
    id: 5,
    title: "Pulp Fiction",
    genre: "Crime • Drama",
    year: 1994,
    rating: 8.9,
    overview:
      "As vidas de dois pistoleiros da máfia, um boxeador, um gângster e sua esposa se entrelaçam em quatro histórias de violência e redenção.",
    duration: "2h 34m",
  },
  {
    id: 6,
    title: "The Matrix",
    genre: "Sci-Fi • Ação",
    year: 1999,
    rating: 8.7,
    overview:
      "Um hacker descobre com rebeldes misteriosos a verdadeira natureza de sua realidade e seu papel na guerra contra seus controladores.",
    duration: "2h 16m",
  },
];
