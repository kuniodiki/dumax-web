import { topLevelComingSoon } from "@/content/coming-soon";
import {
  buildComingSoonMetadata,
  ComingSoonView,
} from "@/components/sections/coming-soon-view";

const entry = topLevelComingSoon.terminos;

export const metadata = buildComingSoonMetadata(entry);

export default function TerminosPage() {
  return <ComingSoonView entry={entry} />;
}
