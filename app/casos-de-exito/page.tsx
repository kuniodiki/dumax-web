import { topLevelComingSoon } from "@/content/coming-soon";
import {
  buildComingSoonMetadata,
  ComingSoonView,
} from "@/components/sections/coming-soon-view";

const entry = topLevelComingSoon["casos-de-exito"];

export const metadata = buildComingSoonMetadata(entry);

export default function CasosDeExitoPage() {
  return <ComingSoonView entry={entry} />;
}
