import { topLevelComingSoon } from "@/content/coming-soon";
import {
  buildComingSoonMetadata,
  ComingSoonView,
} from "@/components/sections/coming-soon-view";

const entry = topLevelComingSoon.industrias;

export const metadata = buildComingSoonMetadata(entry);

export default function IndustriasPage() {
  return <ComingSoonView entry={entry} />;
}
