import { getTranslations } from "next-intl/server";
import { umamiEvent } from "@/lib/analytics";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { currentLocale } from "@/lib/locale";
import { pathFor } from "@/lib/routes";

// Our own product, shown after the client work. Plain markup without reveal
// motion, so nothing here starts hidden. The card keeps the product's own
// colours (graphite and signal yellow) so it reads as a separate brand.
export async function OwnProduct() {
  const t = await getTranslations("product");
  const points = t.raw("points") as string[];
  const locale = await currentLocale();

  return (
    <Section tone="white">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-16">
          <div>
            <Eyebrow>{t("eyebrow")}</Eyebrow>
            <h2 className="mt-4 max-w-[16ch] font-display text-[clamp(2rem,4vw,3.5rem)] leading-[0.98] tracking-[-0.04em]">
              {t("title")}
            </h2>
            <p className="mt-6 max-w-[46ch] text-[1.0625rem] leading-7 text-ink/80">{t("lead")}</p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button href={pathFor(locale, "trasicum")}>{t("more")}</Button>
              <Button
                href="https://trasicum.com"
                external
                variant="soft"
                track={umamiEvent("product-click", { location: "home", product: "trasicum" })}
              >
                {t("cta")}
              </Button>
            </div>
          </div>
          <div className="rounded-3xl border-b-[6px] border-[#F5B800] bg-[#15191D] p-7 text-white md:p-10">
            {/* eslint-disable-next-line @next/next/no-img-element -- small SVG wordmark */}
            <img
              src="/products/trasicum-wordmark.svg"
              alt={t("logoAlt")}
              width={842}
              height={127}
              className="h-auto w-[min(100%,20rem)]"
            />
            <ul className="mt-8 grid gap-3">
              {points.map((point) => (
                <li key={point} className="flex gap-3 leading-7 text-white/85">
                  <span aria-hidden className="mt-2.5 size-2.5 shrink-0 rounded-sm bg-[#F5B800]" />
                  {point}
                </li>
              ))}
            </ul>
            <p className="mt-8 inline-block rounded-md bg-[#F5B800] px-3 py-1 text-sm font-semibold text-[#15191D]">
              {t("status")}
            </p>
          </div>
        </div>
      </Container>
    </Section>
  );
}
