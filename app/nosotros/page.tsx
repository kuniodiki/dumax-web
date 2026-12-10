import { topLevelComingSoon } from "@/content/coming-soon";
import {
  buildComingSoonMetadata,
  ComingSoonView,
} from "@/components/sections/coming-soon-view";

const entry = topLevelComingSoon.nosotros;

export const metadata = buildComingSoonMetadata(entry);

export default function NosotrosPage() {
  return <ComingSoonView entry={entry} />;
}
