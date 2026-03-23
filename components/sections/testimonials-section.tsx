import Image from "next/image";

const testimonials = [
  {
    name: "Aarav Sharma",
    role: "Founder, Nova Commerce",
    quote:
      "Moon Technology translated our ideas into an experience that looked premium, felt fast, and made our brand finally feel established.",
    image: "/client-1.jpg",
  },
  {
    name: "Sophia Clarke",
    role: "Director, Vertex Studio",
    quote:
      "The team was thoughtful, highly responsive, and incredibly strong in both execution and design clarity. We trusted them from day one.",
    image: "/client-2.jpg",
  },
  {
    name: "Daniel Kim",
    role: "Product Lead, Orbit Systems",
    quote:
      "They didn’t just build screens. They helped us shape the product, simplify the experience, and present the company at a much higher level.",
    image: "/client-3.jpg",
  },
];

export function TestimonialsSection() {
  return (
    <section className="bg-[#deecea] py-20 md:py-28">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">
            Testimonials
          </p>
          <h2 className="font-serif text-4xl leading-none text-slate-950 sm:text-5xl md:text-6xl">
            Feedback from our long-term clients
          </h2>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {testimonials.map((item, index) => (
            <article
              key={item.name}
              className={`rounded-[28px] border border-black/8 bg-white/55 p-7 shadow-[0_10px_30px_rgba(11,13,18,0.06)] backdrop-blur-sm md:p-8 ${
                index === 0 ? "lg:col-span-2" : ""
              }`}
            >
              <div className="mb-6 text-6xl leading-none text-violet-500">“</div>

              <p className="max-w-3xl font-serif text-3xl leading-tight text-slate-950 md:text-4xl">
                {item.quote}
              </p>

              <div className="mt-8 flex items-center gap-4">
                <div className="overflow-hidden rounded-2xl">
                  <Image
                    src={item.image}
                    alt={item.name}
                    width={72}
                    height={72}
                    className="h-[72px] w-[72px] object-cover"
                  />
                </div>

                <div>
                  <h4 className="font-semibold text-slate-950">{item.name}</h4>
                  <p className="text-sm text-slate-600">{item.role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}