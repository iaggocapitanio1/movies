import { type ImageSourcePropType } from "react-native";

import { icons } from "./icons";

export const Routes = {
  HOME: "/(tabs)",
  SEARCH: "/(tabs)/search",
  SAVED: "/(tabs)/saved",
  PROFILE: "/(tabs)/profile",
} as const;

export type AppRoute = (typeof Routes)[keyof typeof Routes];

export interface TabRoute {
  name: string;
  title: string;
  icon: ImageSourcePropType;
}

export const TAB_ROUTES: TabRoute[] = [
  { name: "index", title: "Home", icon: icons.home },
  { name: "search", title: "Search", icon: icons.search },
  { name: "saved", title: "Saved", icon: icons.save },
  { name: "profile", title: "Profile", icon: icons.person },
];
