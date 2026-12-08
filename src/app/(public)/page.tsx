import HeroSection from "@/components/features/home/HeroSection";
import PartnerLogos from "@/components/features/home/PartnerLogos";
import SplitSection from "@/components/features/home/SplitSection";
import FeatureList from "@/components/features/home/FeatureList";
import CheckList from "@/components/features/home/CheckList";
import CallToAction from "@/components/features/home/CallToAction";
import RoleCallout from "@/components/features/home/RoleCallout";
import Testimonials from "@/components/features/home/Testimonials";

// La page d'accueil : on affiche les sections les unes après les autres.
export default function Page() {
  return (
    <main className="bg-white">
      <HeroSection />
      <PartnerLogos />

      <SplitSection
        id="pourquoi-taskd"
        imageSrc="/images/why-taskd.jpg"
        imageAlt="Collaboratrice TaskD au travail"
        aspectClass="aspect-[4/5]"
      >
        <h2 className="text-3xl font-bold leading-tight text-ink sm:text-4xl">
          Pourquoi TaskD vous sera-t-il bénéfique ?
        </h2>
        <FeatureList />
      </SplitSection>

      <CallToAction />

      <SplitSection
        imageSrc="/images/challenges.jpg"
        imageAlt="Équipe collaborant sur une tâche"
        aspectClass="aspect-[3/2]"
      >
        <h2 className="text-3xl font-bold leading-tight text-ink sm:text-4xl">
          Relevez les défis et surpassez-vous en compétences
        </h2>
        <CheckList />
      </SplitSection>

      <RoleCallout />
      <Testimonials />
    </main>
  );
}
