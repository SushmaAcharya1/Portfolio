import type { CSSProperties } from "react";

const toneColors: Record<string, string> = {
  blue: "#3c79ff",
  green: "#41b883",
  violet: "#8a63ff",
  amber: "#ff9a3d",
  cyan: "#26b6d9",
};

export function aboutToneStyle(tone: string): CSSProperties {
  return {
    "--about-tone": toneColors[tone] ?? toneColors.blue,
  } as CSSProperties;
}
