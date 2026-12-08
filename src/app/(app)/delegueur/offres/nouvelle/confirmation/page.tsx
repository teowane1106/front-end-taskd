import ConfirmationScreen from "@/components/features/confirmation/ConfirmationScreen";

// Confirmation après création de tâche.
export default function TaskCreatedConfirmationPage() {
  return (
    <ConfirmationScreen
      title="Félicitation"
      message={"Vous venez de créer une tâche.\nContinuer à optimiser votre travail en\ncréant encore plus de tâche"}
      imageSrc="/assets/icons/medal-ribbon.png"
      imageAlt="Médaille de succès"
      actions={[
        { label: "Ajouter une tâche", href: "/delegueur/offres/nouvelle/tache", variant: "primary" },
        { label: "Ajouter une offre", href: "/delegueur/offres/nouvelle", variant: "dark" },
        { label: "Plus tard", href: "/delegueur/offres", variant: "outline" },
      ]}
    />
  );
}
