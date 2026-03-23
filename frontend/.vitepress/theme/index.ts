import DefaultTheme from "vitepress/theme";
import type { Component } from "vue";
import { h } from "vue";

import FuzzyShell from "./components/FuzzyShell.vue";

export default {
  ...DefaultTheme,
  Layout() {
    return h(DefaultTheme.Layout as Component, null, {
      "home-hero-image": () => h(FuzzyShell),
    });
  },
};
