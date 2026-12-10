import { topLevelComingSoon } from "@/content/coming-soon";
import {
  buildComingSoonMetadata,
  ComingSoonView,
} from "@/components/sections/coming-soon-view";

const entry = topLevelComingSoon.contacto;

export const metadata = buildComingSoonMetadata(entry);

export default function ContactoPage() {
  return <ComingSoonView entry={entry} />;
}
