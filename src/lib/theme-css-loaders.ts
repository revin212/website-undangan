import type { ThemePresetId } from "@/lib/theme-presets";

export function loadThemeCss(preset: ThemePresetId): Promise<unknown> {
  switch (preset) {
    case "modernSage":
      return import("@/app/themes/modernSage.css");
    case "midnightLilac":
      return import("@/app/themes/midnightLilac.css");
    case "coastalBlue":
      return import("@/app/themes/coastalBlue.css");
    case "softBloom":
      return import("@/app/themes/softBloom.css");
    case "clayUmber":
      return import("@/app/themes/clayUmber.css");
    case "noirEmerald":
      return import("@/app/themes/noirEmerald.css");
    case "deepSapphire":
      return import("@/app/themes/deepSapphire.css");
    default:
      return import("@/app/themes/modernSage.css");
  }
}
