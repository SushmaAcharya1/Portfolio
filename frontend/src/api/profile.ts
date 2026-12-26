import type { Profile } from "../types/profile";
import { staticPortfolio } from "./staticPortfolio";

export function getProfile(): Profile {
  return staticPortfolio.profile;
}
