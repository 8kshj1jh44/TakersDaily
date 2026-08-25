import Image from "next/image";
import { Quote, MessageCircle } from "lucide-react";

const FACEBOOK_POST =
  "https://www.facebook.com/photo.php?fbid=122121186795306495&set=pb.61589194859283.-2207520000&type=3";
const INSTAGRAM = "https://www.instagram.com/takersdaily/";
const FACEBOOK_PAGE = "https://www.facebook.com/profile.php?id=61589194859283";

export function FeaturedSpotlight() {
  return (
    <section
      id="spotlight"
      className="torn-edge torn-edge--top torn-edge--bottom bg-oat-cream py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-stretch overflow-hidden rounded-3xl border-2 border-matcha-deep/15 bg-oat-surface shadow-xl lg:grid-cols-2">
          {/* Visual side with floating Messenger action */}
          <div className="relative min-h-[280px] bg-matcha-deep lg:min-h-full">
            <Image
              src="/loyalty.jpg"
              alt="Takers Daily daily highlight post"
              fill
              unoptimized
              sizes="(min-width: 1024px) 50vw, 100vw"
              priority={false}
              className="object-cover"
            />
            <a
              href={FACEBOOK_PAGE}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Direct message on Messenger"
              className="absolute bottom-5 left-5 inline-flex items-center gap-2 rounded-full bg-[#0084FF] px-4 py-2.5 text-sm font-semibold text-white shadow-lg transition-transform hover:-translate-y-0.5"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Message Us
            </a>
          </div>

          {/* Editorial content */}
          <div className="flex flex-col justify-center gap-6 p-8 sm:p-12">
            <p className="inline-flex w-fit items-center gap-2 rounded-full bg-matcha-deep px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-oat-cream">
              As Seen on Our Feed
            </p>

            <h2 className="font-serif text-3xl font-bold leading-tight text-matcha-deep sm:text-4xl">
              The Daily Highlight
            </h2>

            <div className="flex gap-3">
              <Quote
                className="h-8 w-8 shrink-0 rotate-180 text-sand-muted"
                aria-hidden="true"
              />
              <p className="text-lg leading-relaxed text-espresso-earth/85">
                &ldquo;Slow-poured, cloud-topped, and made to order — this is
                what a little patience tastes like. Tag us in yours, and you
                might just make the feed.&rdquo;
              </p>
            </div>

            <div className="mt-2 flex flex-wrap items-center gap-3">
              <a
                href={FACEBOOK_POST}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center rounded-full bg-matcha-deep px-6 text-sm font-semibold text-oat-cream transition-colors hover:bg-matcha-light"
              >
                View on Facebook
              </a>
              <a
                href={INSTAGRAM}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center rounded-full border border-matcha-deep/30 px-6 text-sm font-semibold text-matcha-deep transition-colors hover:bg-matcha-deep hover:text-oat-cream"
              >
                Follow @takersdaily
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}