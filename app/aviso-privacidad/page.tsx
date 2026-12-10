import { topLevelComingSoon } from "@/content/coming-soon";
import {
  buildComingSoonMetadata,
  ComingSoonView,
} from "@/components/sections/coming-soon-view";

const entry = topLevelComingSoon["aviso-privacidad"];

export const metadata = buildComingSoonMetadata(entry);

export default function AvisoPrivacidadPage() {
  return <ComingSoonView entry={entry} />;
}
