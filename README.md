# Movies

Aplicativo mobile de descoberta de filmes construído com Expo, React Native e NativeWind. Permite navegar por um catálogo de filmes, visualizar detalhes e explorar uma interface limpa com suporte a Android, iOS e Web.

## Stack

- **[Expo](https://expo.dev) ~54** com New Architecture habilitada
- **[Expo Router](https://docs.expo.dev/router/introduction) ~6** — roteamento baseado em arquivos com rotas tipadas
- **[React Native](https://reactnative.dev) 0.81** — framework mobile
- **[NativeWind](https://www.nativewind.dev) ^4** — Tailwind CSS para React Native
- **[TypeScript](https://www.typescriptlang.org) ~5.9** — tipagem estática
- **[react-native-safe-area-context](https://github.com/th3rdwave/react-native-safe-area-context)** — suporte a safe areas
- **[react-native-reanimated](https://docs.swmansion.com/react-native-reanimated) ~4** — animações de alta performance

## Estrutura do projeto

```
movies/
├── app/
│   ├── _layout.tsx          # Layout raiz com Stack navigator
│   ├── index.tsx            # Tela principal — lista de filmes
│   ├── globals.css          # Diretivas Tailwind (base, components, utilities)
│   └── movie/
│       └── [id].tsx         # Tela de detalhes do filme
├── constants/
│   ├── movies.ts            # Dados mock dos filmes
│   ├── icons.ts             # Referências de ícones
│   └── images.ts            # Referências de imagens
├── assets/                  # Ícones, imagens e splash screen
├── tailwind.config.js       # Configuração do Tailwind com tema customizado
├── metro.config.js          # Configuração do Metro com NativeWind
└── babel.config.js          # Preset Expo com jsxImportSource NativeWind
```

## Pré-requisitos

- Node.js >= 18
- npm >= 10
- [Expo Go](https://expo.dev/go) no dispositivo físico, ou emulador Android/iOS configurado

## Instalação

```bash
npm install
```

## Executando o projeto

```bash
# Inicia o servidor de desenvolvimento
npx expo start

# Abre diretamente no Android
npx expo start --android

# Abre diretamente no iOS
npx expo start --ios

# Abre no navegador (Web)
npx expo start --web
```

Ao iniciar, escaneie o QR code com o **Expo Go** (Android) ou com a câmera (iOS).

## Scripts disponíveis

| Comando           | Descrição                            |
| ----------------- | ------------------------------------ |
| `npm start`       | Inicia o servidor Metro              |
| `npm run android` | Abre no emulador/dispositivo Android |
| `npm run ios`     | Abre no simulador/dispositivo iOS    |
| `npm run web`     | Abre no navegador                    |
| `npm run lint`    | Executa o linter (ESLint)            |

## Tema de cores

As cores do projeto são definidas em `tailwind.config.js`:

| Token       | Valor     |
| ----------- | --------- |
| `primary`   | `#030014` |
| `secondary` | `#151312` |
| `accent`    | `#AB8BFF` |
| `light.100` | `#D6C7FF` |
| `light.200` | `#A8B5DB` |
| `dark.100`  | `#221F3D` |

## Licença

Projeto pessoal para fins de estudo e desenvolvimento.
