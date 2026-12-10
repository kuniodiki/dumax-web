import { topLevelComingSoon } from "@/content/coming-soon";
import {
  buildComingSoonMetadata,
  ComingSoonView,
} from "@/components/sections/coming-soon-view";

const entry = topLevelComingSoon.tecnologia;

export const metadata = buildComingSoonMetadata(entry);

export default function TecnologiaPage() {
  return <ComingSoonView entry={entry} />;
}
