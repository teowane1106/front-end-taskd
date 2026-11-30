import LoginAside from "@/components/features/auth/LoginAside";
import LoginForm from "@/components/features/auth/LoginForm";

// On place l'illustration et le formulaire côte à côte.
export default function Page() {
  return (
    <div className="mx-auto grid max-w-screen-2xl items-center gap-10 px-4 py-10 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-12 lg:py-16">
      <LoginAside />
      <LoginForm />
    </div>
  );
}
