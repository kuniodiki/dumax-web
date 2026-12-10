import { topLevelComingSoon } from "@/content/coming-soon";
import {
  buildComingSoonMetadata,
  ComingSoonView,
} from "@/components/sections/coming-soon-view";

const entry = topLevelComingSoon.cumplimiento;

export const metadata = buildComingSoonMetadata(entry);

export default function CumplimientoPage() {
  return <ComingSoonView entry={entry} />;
}
