import { Leaf, CloudFog, Coffee } from "lucide-react";

const pillars = [
  {
    icon: Leaf,
    title: "Authentic Matcha",
    body: "Every bowl starts with authentic ceremonial-grade matcha from Uji, whisked fresh to order. No shortcuts — just water, whisk, and intention.",
  },
  {
    icon: CloudFog,
    title: "The Cloud Foam Layer",
    body: "Our signature clouds are slow-whipped, salted foams layered over each drink. The result is a velvety, savory-creamy crown that sits until the last sip.",
  },
  {
    icon: Coffee,
    title: "Slow Cold Brew",
    body: "Cold brew isn't rushed here. Grounds steep slowly and quietly for hours, coaxing out a bold, cacao-rich profile with none of the bitterness.",
  },
];

export function Story() {
  return (
    <section
      id="story"
      className="torn-edge torn-edge--top torn-edge--bottom bg-oat-surface/50 py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sand-muted">
              The Art of the Slow Pour
            </p>
            <h2 className="mt-4 font-serif text-4xl font-bold leading-tight text-matcha-deep sm:text-5xl">
              Craft that rewards patience.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-espresso-earth/80">
              Takers Daily is built on a simple belief: when quality leaves and
              slow hands do the work, you don&rsquo;t need to shout about it.
              From the first whisk of ceremonial matcha to the last drop of a
              slow-pulled cold brew, every drink leaves our counter the way
              we&rsquo;d want it handed to us.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-espresso-earth/80">
              Each cloud is layered by hand, each brew is steeped on its own
              clock, and every pour is made to order — never from a bottle.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            {pillars.map(({ icon: Icon, title, body }) => (
              <div
                key={title}
                className="flex gap-5 rounded-2xl border border-espresso-earth/10 bg-oat-cream p-6"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-matcha-deep text-oat-cream">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-semibold text-matcha-deep">
                    {title}
                  </h3>
                  <p className="mt-2 leading-relaxed text-espresso-earth/75">
                    {body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}