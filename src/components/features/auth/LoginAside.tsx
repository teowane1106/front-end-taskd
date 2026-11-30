import AuthAside from "./AuthAside";

// Le texte et l'image à gauche de la connexion.
export default function LoginAside() {
  return (
    <AuthAside
      title="Connectez vous"
      description="Bienvenue à vous. Accédez maintenant à votre univers"
      imageSrc="/images/login-illustration.png"
      imageAlt="Illustration de la connexion à TaskD"
      imageHeight={703}
    />
  );
}
