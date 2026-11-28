// Everything you're likely to want to change lives here.
export const SITE = {
  title: "MC on Petrova",
  tagline: "A Create Vanilla+ world!",
  minecraftVersion: "1.21.1",
  loader: "NeoForge 21.1.267",
  // TODO: replace with the Google Drive link to the modpack.
  modpackUrl: "https://github.com/StarlightAbove/minecraft-server/releases/download/1.0/MCOnPetrova.1.0.0.mrpack",
  // Official site of Prism Launcher.
  launcherUrl: "https://prismlauncher.org/download/",
  // Optional shader setup. Not part of the modpack.
  shaderLinks: {
    sodium: "https://modrinth.com/mod/sodium/version/mc1.21.1-0.8.12-neoforge",
    // Version list filtered to this loader and game version, so the newest is on top.
    iris: "https://modrinth.com/mod/iris/versions?l=neoforge&g=1.21.1",
    irisFix: "https://www.curseforge.com/minecraft/mc-mods/aeronautics-iris-fix",
    complementaryReimagined: "https://modrinth.com/shader/complementary-reimagined",
    complementaryUnbound: "https://modrinth.com/shader/complementary-unbound",
  },
  // TODO: add the server address. Leave empty to show "Coming soon".
  serverAddress: "mc.elizakishan.com",
  // Instagram handle (without the @) that people message to get whitelisted.
  whitelistContact: "eliza.kishan",
  // BlueMap, proxied by this site (see next.config.ts). Leave empty to show the placeholder.
  mapUrl: "/map/index.html",
};

export const REFRESH_SECONDS = 15;
