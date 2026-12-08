import ConfirmationScreen from "@/components/features/confirmation/ConfirmationScreen";

// Confirmation après ajout d'un collaborateur.
export default function CollaboratorAddedConfirmationPage() {
  return (
    <ConfirmationScreen
      title="Félicitation"
      message={"Vous venez d’ajouter un collaborateur à\nvotre niche de travail"}
      // Placeholder : green-check-circle.png demandé mais absent de public/assets/icons.
      imageSrc="/assets/icons/medal-ribbon.png"
      imageAlt="Validation"
      actions={[{ label: "Okay", href: "/delegueur/offres", variant: "primary" }]}
    />
  );
}
