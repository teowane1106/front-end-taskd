import RegisterAside from "@/components/features/auth/RegisterAside";
import RegisterForm from "@/components/features/auth/RegisterForm";

// On place l'illustration et le formulaire côte à côte.
export default function Page() {
  return (
    <div className="mx-auto grid w-full max-w-screen-2xl items-start gap-8 px-4 py-8 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-12 lg:py-16">
      <RegisterAside />
      <RegisterForm />
    </div>
  );
}
