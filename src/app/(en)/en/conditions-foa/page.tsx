import ConditionsFoa from "@/components/ConditionsFoa";
import { FOA } from "@/content/foa";
import { metadonneesPage } from "@/lib/metadonnees";

export const generateMetadata = metadonneesPage("/conditions-foa", "en", {
  title: FOA.en.titre,
  description: FOA.en.intro,
});

export default function Page() {
  return <ConditionsFoa lang="en" />;
}
