import type { Profile } from "../domain/profile";
import { getPortfolioDocument } from "../../content";

export function getProfile(): Profile {
  return getPortfolioDocument().profile as Profile;
}
