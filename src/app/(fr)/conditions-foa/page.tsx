import ConditionsFoa from "@/components/ConditionsFoa";
import { FOA } from "@/content/foa";
import { metadonneesPage } from "@/lib/metadonnees";

export const generateMetadata = metadonneesPage("/conditions-foa", "fr", {
  title: FOA.fr.titre,
  description: FOA.fr.intro,
});

export default function Page() {
  return <ConditionsFoa lang="fr" />;
}
