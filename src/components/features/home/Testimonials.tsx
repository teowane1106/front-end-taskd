import Image from "next/image";
import { testimonials } from "./homeContent";

// Les avis des utilisateurs, affichés deux par deux.
export default function Testimonials() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-24">
      <h2 className="text-3xl font-bold text-ink sm:text-4xl">Nos utilisateurs disent</h2>

      {/* Une carte pour chaque avis. */}
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {testimonials.map((testimonial) => (
          <article key={testimonial.id} className="rounded-3xl bg-surface-muted p-6 sm:p-8">
            <div className="flex items-center gap-4">
              <Image
                src={testimonial.avatar}
                alt={`Portrait de ${testimonial.name}`}
                width={80}
                height={80}
                className="h-16 w-16 rounded-2xl object-cover"
              />
              <div>
                <h3 className="font-semibold text-ink">{testimonial.name}</h3>
                <p className="text-sm text-ink-soft/70">{testimonial.role}</p>
              </div>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-ink-soft/80 sm:text-base">« {testimonial.quote} »</p>
          </article>
        ))}
      </div>
    </section>
  );
}
