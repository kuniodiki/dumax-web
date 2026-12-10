import { topLevelComingSoon } from "@/content/coming-soon";
import {
  buildComingSoonMetadata,
  ComingSoonView,
} from "@/components/sections/coming-soon-view";

const entry = topLevelComingSoon["solicitar-demo"];

export const metadata = buildComingSoonMetadata(entry);

export default function SolicitarDemoPage() {
  return <ComingSoonView entry={entry} />;
}
