import { topLevelComingSoon } from "@/content/coming-soon";
import {
  buildComingSoonMetadata,
  ComingSoonView,
} from "@/components/sections/coming-soon-view";

const entry = topLevelComingSoon.accesorios;

export const metadata = buildComingSoonMetadata(entry);

export default function AccesoriosPage() {
  return <ComingSoonView entry={entry} />;
}
