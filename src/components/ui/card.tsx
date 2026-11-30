// Le carton blanc qui contient les formulaires.
export default function Card({ children }: { children: React.ReactNode }) {
  return <div className="rounded-3xl bg-white p-6 sm:p-10 lg:p-14">{children}</div>;
}
