import Image from 'next/image';
import IntroPage from '@/components/IntroPage';
import TitreSection from '@/components/TitreSection';
import { SchemaParcours } from '@/components/Schemas';
import { metadonneesPage } from '@/lib/metadonnees';
import { FilAriane, JsonLd } from '@/components/JsonLd';

export const generateMetadata = metadonneesPage('/services', 'fr', {
  title: 'Nos services d\'ingénierie pédagogique — XP-NOVA',
  description: 'Du diagnostic des compétences à l\'évaluation des acquis : référentiels, curricula, supports et évaluation. XP-NOVA conçoit, les partenaires animent.',
});

export default function ServicesPage() {
  const services = [
    {
      title: 'Diagnostic métiers',
      image: '/images/illustrations/diagnostic-metiers.webp',
      definition:
        "Analyser les besoins en compétences d'une organisation, cartographier les métiers et identifier les écarts entre compétences disponibles et attendues.",
      description:
        "Analyse des besoins en compétences, cartographie des métiers, identification des gaps, analyse des effectifs.",
      livrables: ['Rapport de diagnostic', 'Cartographie des métiers', 'Identification des gaps'],
      perimetre:
        "XP-NOVA réalise le diagnostic et en formalise les conclusions. Le déploiement des formations qui en découlent est assuré par des organismes de formation partenaires.",
      duree: '10 à 20 jours',
    },
    {
      title: 'Référentiels',
      image: '/images/illustrations/referentiels.webp',
      definition:
        "Concevoir des référentiels d'activités et de compétences ainsi que des référentiels de métiers, alignés sur les réalités locales et les standards de référence.",
      description:
        "Conception de référentiels de compétences et de métiers adaptés aux réalités locales et aux standards internationaux.",
      livrables: ['Référentiels de compétences', 'Référentiels de métiers', "Grilles d'évaluation"],
      perimetre:
        "La conception des référentiels relève de XP-NOVA ; leur mise en œuvre pédagogique est confiée aux organismes de formation partenaires.",
      duree: '15 à 30 jours',
    },
    {
      title: 'Curricula et parcours',
      image: '/images/illustrations/curricula-parcours.webp',
      definition:
        "Structurer des curricula et parcours pédagogiques complets : objectifs d'apprentissage, modules, séquences, durées et méthodes d'animation.",
      description:
        'Conception de curricula et parcours pédagogiques structurés : objectifs, modules, séquences, durées, méthodes.',
      livrables: ['Curricula de formation', 'Parcours pédagogiques', 'Guides de formation'],
      perimetre:
        "XP-NOVA conçoit les parcours ; les organismes partenaires en assurent l'animation auprès des apprenants.",
      duree: '20 à 40 jours',
    },
    {
      title: 'Contenus et supports',
      image: '/images/illustrations/contenus-supports.webp',
      definition:
        "Produire des contenus pédagogiques adaptés au public cible : supports de cours, guides pratiques, études de cas et exercices contextualisés.",
      description:
        'Conception de contenus pédagogiques adaptés au public cible : supports, guides, études de cas, exercices.',
      livrables: ['Supports de formation', 'Guides pratiques', 'Études de cas'],
      perimetre:
        "La production des contenus est assurée par XP-NOVA ; l'usage en session est réalisé par les formateurs des organismes partenaires.",
      duree: '20 à 40 jours',
    },
    {
      title: 'Évaluation des acquis',
      image: '/images/illustrations/evaluation-acquis.webp',
      definition:
        "Concevoir des outils d'évaluation des compétences : tests de connaissances, mises en situation et grilles d'observation objectives.",
      description:
        "Conception d'outils d'évaluation : tests de connaissances, mises en situation, grilles d'observation.",
      livrables: ["Tests d'évaluation", "Grilles d'observation"],
      perimetre:
        "XP-NOVA conçoit les dispositifs d'évaluation ; la passation et la délivrance en session relèvent des organismes partenaires.",
      duree: '10 à 20 jours',
    },
    {
      title: 'Cahiers des charges',
      image: '/images/illustrations/cahiers-des-charges.webp',
      definition:
        "Rédiger des cahiers des charges destinés aux organismes de formation partenaires : objectifs pédagogiques, profils requis et infrastructures.",
      description:
        "Rédaction des cahiers des charges pour organismes de formation partenaires : objectifs, profils, infrastructures.",
      livrables: ['Cahier des charges', "Grille d'évaluation", 'Planning indicatif'],
      perimetre:
        "Le cahier des charges est rédigé par XP-NOVA pour sélectionner et cadrer les organismes qui déploieront les formations.",
      duree: '10 à 15 jours',
    },
    {
      title: 'Suivi pédagogique',
      image: '/images/illustrations/suivi-pedagogique.webp',
      definition:
        "Concevoir des dispositifs de suivi et de pilotage pédagogique : indicateurs, tableaux de bord et modèles de rapports.",
      description:
        'Conception de dispositifs de suivi et de pilotage pédagogique : indicateurs, tableaux de bord, rapports.',
      livrables: ['Indicateurs de suivi', 'Tableaux de bord', 'Modèles de rapports'],
      perimetre:
        "XP-NOVA définit le cadre de suivi ; la remontée des données de session est assurée par les organismes partenaires qui animent.",
      duree: '10 à 15 jours',
    },
  ];

  const donneesStructurees = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: "Services d'ingénierie de la formation — XP-NOVA",
    description: "Conception de dispositifs de formation professionnelle : diagnostic métiers, référentiels de compétences, curricula, contenus pédagogiques, outils d'évaluation, cahiers des charges et suivi pédagogique. L'animation est assurée par des organismes partenaires.",
    serviceType: services.map((service) => service.title),
    provider: { '@id': 'https://ingenierie-formation.xp-nova.com/#organisation' },
    areaServed: { '@type': 'Country', name: 'Cameroon' },
    url: 'https://ingenierie-formation.xp-nova.com/services',
  };

  return (
    <>
      <JsonLd data={donneesStructurees} />
      <div className="flex flex-col">
      <section className="py-16 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <FilAriane langue="fr" cheminFr="/services" nom="Nos services d'ingénierie pédagogique" />
          <h1 className="text-4xl font-bold text-[#0D1F5C] mb-6">Nos services d'ingénierie pédagogique</h1>
          <p className="text-lg text-[#5A6072] max-w-3xl">
            Nous concevons des dispositifs de formation complets, du diagnostic des besoins en compétences jusqu'à l'évaluation des acquis. Nous concevons ; les organismes partenaires animent.
          </p>
          <IntroPage cle="services" lang="fr">
            <SchemaParcours lang="fr" />
          </IntroPage>
        </div>
      </section>

      <section className="py-16 px-6 bg-[#F4F5F8]">
        <div className="max-w-6xl mx-auto">
          <TitreSection titre="Les sept services" texte="Pour chacun : ce qu'il consiste à faire, les livrables que vous recevez, la part qui revient à XP-NOVA et la durée indicative de conception." />
        </div>
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div key={service.title} className="bg-white rounded border border-[#E2E5EC] overflow-hidden flex flex-col">
              {/* Illustration générée par IA, hébergée par le site : mention unique en bas de la liste (DG, 20/10/2026). */}
              <Image src={service.image} alt={`Illustration — ${service.title}`} className="w-full h-40 object-cover" width={1200} height={800} sizes="(min-width: 1152px) 368px, (min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" />
              <div className="p-6 flex flex-col flex-1">
                <h2 className="text-xl font-bold text-[#0D1F5C] mb-3">{service.title}</h2>
                <p className="text-[#5A6072] mb-4 text-sm italic">{service.definition}</p>
                <div className="mb-4">
                  <h3 className="text-sm font-semibold text-[#0D1F5C] mb-2">Livrables</h3>
                  <ul className="text-sm text-[#5A6072] list-disc list-inside">
                    {service.livrables.map((livrable) => (
                      <li key={livrable}>{livrable}</li>
                    ))}
                  </ul>
                </div>
                <div className="mb-4">
                  <h3 className="text-sm font-semibold text-[#0D1F5C] mb-2">Périmètre d'intervention</h3>
                  <p className="text-sm text-[#5A6072]">{service.perimetre}</p>
                </div>
                <p className="text-sm text-[#5A6072] mt-auto">
                  <span className="font-semibold">Durée indicative :</span> {service.duree}
                </p>
              </div>
            </div>
          ))}
        </div>
        <p className="max-w-6xl mx-auto mt-8 text-[11px] leading-snug text-[#5A6072]">Les illustrations de cette page sont générées et non contractuelles.</p>
      </section>

      <section className="py-16 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <TitreSection titre="Les limites du périmètre" texte="Ce que la division ne fait pas, pour que vous sachiez d'emblée ce qu'il faudra confier à un organisme de formation ou à une autorité." />
          <div className="p-6 bg-[#F4F5F8] border-l-4 border-[#D4A017] mb-8">
            <h2 className="text-xl font-bold text-[#0D1F5C] mb-3">Ce que nous ne faisons pas</h2>
            <ul className="text-[#5A6072] list-disc list-inside">
              <li>Animation directe de sessions de formation (assurée par les partenaires)</li>
              <li>Mobilisation de formateurs (assurée par les partenaires)</li>
              <li>Gestion des participants (assurée par les partenaires)</li>
              <li>Délivrance de certifications réglementaires (hors périmètre)</li>
            </ul>
          </div>
          <a
            href="/contact"
            className="inline-block px-6 py-3 bg-[#D4A017] text-[#0D1F5C] rounded font-semibold hover:bg-[#E9C25A] transition-colors"
          >
            Demander un cadrage pédagogique
          </a>
        </div>
      </section>
    </div>
    </>
  );
}
