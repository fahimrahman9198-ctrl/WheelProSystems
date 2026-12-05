import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";

const clips = new Map([
  ["london-wheel-repair", "See how wheel photos and job details can arrive together, ready for a quote."],
  ["wheel-transformers", "See how a mobile wheel repair can go from photos to a confirmed booking deposit."],
  ["alloy-wheel-repair-edmonton", "See how a customer can add wheel photos directly to a repair request."],
]);

const extraClips = new Map([
  ["wheel-tech-rim-repair", "Preview how a sample payment or deposit can stay tied to a repair job."],
  ["wheel-works-edmonton", "See how sample photos and repair details move from the request to the quote queue."],
  ["dt-wheel-repair", "Preview how a sample payment or deposit can stay tied to a repair job."],
  ["pj-wheels", "Preview how a sample payment or deposit can stay tied to a repair job."],
  ["wheelfx-windsor", "See how sample photos and repair details move from the request to the quote queue."],
  ["calgary-rim-repair", "Preview how a sample payment or deposit can stay tied to a repair job."],
  ["wheel-wizards", "Preview how a sample payment or deposit can stay tied to a repair job."],
  ["complete-wheel-shop", "Preview how a sample payment or deposit can stay tied to a repair job."],
  ["elite-wheel-repair", "Preview how a sample payment or deposit can stay tied to a repair job."],
  ["the-rim-guy", "Preview how a sample payment or deposit can stay tied to a repair job."],
  ["kwicksilver-calgary", "Preview how a sample payment or deposit can stay tied to a repair job."],
  ["gta-rim-repair", "Preview the quote follow-up workflow with sample data."],
  ["rimpros", "Preview how a sample payment or deposit can stay tied to a repair job."],
  ["the-wheel-clinic-canada", "Preview how a sample payment or deposit can stay tied to a repair job."],
  ["eurospot", "Preview how a sample payment or deposit can stay tied to a repair job."],
  ["panther-wheels", "Preview how a sample payment or deposit can stay tied to a repair job."],
]);

export function DemoWalkthrough({ slug, name }: { slug: string; name: string }) {
  const summary = clips.get(slug) ?? extraClips.get(slug);
  const seconds = clips.has(slug) ? 34 : 19;
  if (!summary) return null;
  const media = `/videos/wheelpro/${slug}`;

  return (
    <section id="video" aria-labelledby="walkthrough-title" className="mx-auto max-w-[1280px] scroll-mt-24 px-5 pt-10 md:px-8 md:pt-14">
      <div className="grid gap-6 rounded-[20px] border border-line bg-[var(--card)] p-5 sm:p-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.75fr)] lg:items-center lg:gap-8">
        <div>
          <p className="shop-label flex items-center gap-2"><Play size={14} aria-hidden="true" /> {seconds}-second walkthrough</p>
          <h2 id="walkthrough-title" className="mt-3 text-balance text-[clamp(1.75rem,3vw,2.7rem)] leading-[1.07] font-medium tracking-[-0.04em] text-ink">
            A preview for {name}
          </h2>
          <p className="mt-3 max-w-[36ch] text-base leading-relaxed text-ink-2">{summary}</p>
          <Link href={`/demo/${slug}/quote`} className="mt-5 inline-flex items-center gap-2 font-medium text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink">
            Try a sample quote <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <video
          controls
          playsInline
          preload="metadata"
          poster={`${media}.jpg`}
          aria-label={`WheelPro walkthrough for ${name}`}
          className="aspect-video w-full min-w-0 rounded-[14px] bg-ink"
        >
          <source src={`${media}.mp4`} type="video/mp4" />
          <a href={`${media}.mp4`}>Open the walkthrough video</a>
        </video>
      </div>
    </section>
  );
}
