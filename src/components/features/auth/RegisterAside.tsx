import AuthAside from "./AuthAside";

// Le texte et l'image à gauche de l'inscription.
export default function RegisterAside() {
  return (
    <AuthAside
      title="Inscrivez-vous ici"
      description="Bénéficiez de toutes les honneurs dont vous avez besoin"
      imageSrc="/images/image_inscription.svg"
      imageAlt="Illustration de l'inscription sur TaskD"
    />
  );
}
