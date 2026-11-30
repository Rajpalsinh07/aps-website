import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { AppImage } from "@/components/shared/app-image";
import { Icon } from "@/components/shared/icon";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { company } from "@/data/company";
import type { ImageAsset } from "@/types";

/** Section 4 – short company introduction (no invented history or numbers). */
export function AboutIntro({ image }: { image: ImageAsset }) {
  return (
    <section className="section-y" aria-labelledby="about-heading">
      <div className="container-site grid items-center gap-12 lg:grid-cols-2">
        <Reveal className="relative order-last lg:order-first">
          <div
            aria-hidden="true"
            className="absolute -bottom-4 -left-4 hidden h-2/3 w-2/3 rounded-xl bg-navy lg:block"
          />
          <div className="relative overflow-hidden rounded-xl border bg-white shadow-raised">
            <AppImage
              image={image}
              sizes="(min-width: 1024px) 45vw, 90vw"
              fit="cover"
              className="aspect-[2/1]"
            />
          </div>
        </Reveal>
        <div>
          <SectionHeading
            id="about-heading"
            eyebrow="About APS"
            title="Made in Ahmedabad for everyday business needs"
          />
          <div className="mt-5 grid gap-4 text-[17px] leading-relaxed text-slate-text">
            {company.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <ul className="mt-8 grid gap-4 sm:grid-cols-3">
            {company.values.map((v) => (
              <li key={v.title} className="rounded-lg border bg-surface p-4">
                <Icon name={v.icon} className="size-6 text-brand-red" />
                <p className="mt-3 font-heading text-sm font-bold text-navy">{v.title}</p>
              </li>
            ))}
          </ul>
          <Button asChild variant="secondary" className="mt-8">
            <Link href="/about/">
              Read More <span className="sr-only">about APS</span> <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
