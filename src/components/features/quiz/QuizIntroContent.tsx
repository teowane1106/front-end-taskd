import Link from "next/link";

// Introduction au quiz (hors espace connecté dans la maquette).
export default function QuizIntroContent() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-white px-4 py-12">
      <div className="w-full max-w-5xl rounded-[28px] bg-white px-6 py-16 text-center shadow-[0_10px_40px_rgba(0,0,0,0.06)] sm:px-12 sm:py-20">
        <div className="mx-auto mb-10 flex h-56 w-full max-w-xl items-center justify-center rounded-[32px] bg-[#edf8ff]">
          {/* Reproduction simplifiée de l’illustration : pas d’asset exact validé. */}
          <div className="relative">
            <div className="rounded-xl bg-primary px-6 py-4 text-left text-white shadow-lg">
              <p className="text-xs font-semibold">QUIZ</p>
              <div className="mt-3 space-y-2">
                <div className="h-2 w-40 rounded bg-white/70" />
                <div className="h-2 w-32 rounded bg-white/70" />
                <div className="h-2 w-36 rounded bg-white/70" />
              </div>
            </div>
            <div className="absolute -right-4 -top-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#f6c900] text-xs font-bold text-navy">
              9:00
            </div>
          </div>
        </div>
        <h1 className="text-4xl font-bold text-navy sm:text-6xl">Quiz test</h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-9 text-muted sm:text-2xl">
          Vous serez soumis à un petit test pour
          <br className="hidden sm:block" />
          affirmer vos compétences
        </p>
        <Link
          href="/collaborateur/tests/test-1"
          className="mx-auto mt-10 inline-flex w-full max-w-xl items-center justify-center rounded-full bg-primary px-8 py-5 text-lg font-medium text-white hover:bg-brand-dark"
        >
          Okay
        </Link>
      </div>
    </main>
  );
}
