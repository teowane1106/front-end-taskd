import RegisterAside from "@/components/features/auth/RegisterAside";
import RegisterForm from "@/components/features/auth/RegisterForm";

// On place l'illustration et le formulaire côte à côte.
export default function Page() {
  return (
    <div className="mx-auto grid max-w-screen-2xl items-center gap-10 px-4 py-10 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-12 lg:py-16">
      <RegisterAside />
      <RegisterForm />
    </div>
  );
}
