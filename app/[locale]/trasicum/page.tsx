import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { umamiEvent } from "@/lib/analytics";
import { parseLocale } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";
import { pathFor } from "@/lib/routes";

type PageProps = {
  params: Promise<{ locale: string }>;
};

type Block = { title: string; body: string };

const TRASICUM_URL = "https://trasicum.com";

export async function generateMetadata({ params }: PageProps) {
  const locale = await parseLocale(params);
  return pageMetadata(locale, "trasicum");
}

// Our own product, told from the studio's side: the problem, how it is built
// and what that says about our work. The sales page for construction
// companies is trasicum.com, so the copy here does not repeat it.
// Plain markup, nothing starts hidden.
export default async function TrasicumPage({ params }: PageProps) {
  const locale = await parseLocale(params);
  setRequestLocale(locale);
  const t = await getTranslations("product.page");
  const built = t.raw("built.items") as Block[];
  const method = t.raw("method.items") as string[];
  const helps = t.raw("now.helps") as string[];

  return (
    <main id="content" className="bg-paper pb-24 md:pb-32">
      <PageHeader eyebrow={t("eyebrow")} title={t("title")} lead={t("lead")}>
        <div className="flex flex-wrap items-center gap-4">
          <Button
            href={TRASICUM_URL}
            external
            variant="inverse"
            track={umamiEvent("product-click", { location: "product-page-top", product: "trasicum" })}
          >
            {t("cta")}
          </Button>
          <span className="rounded-md bg-[#F5B800] px-3 py-1 text-sm font-semibold text-[#15191D]">
            {t("status")}
          </span>
        </div>
      </PageHeader>

      <Container>
        <section aria-labelledby="problem" className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <Eyebrow>{t("problem.eyebrow")}</Eyebrow>
            <h2
              id="problem"
              className="mt-4 max-w-[16ch] font-display text-[clamp(2rem,4vw,3.5rem)] leading-[0.98] tracking-[-0.04em]"
            >
              {t("problem.title")}
            </h2>
          </div>
          <div className="space-y-5 text-[1.0625rem] leading-8 text-ink/80">
            <p>{t("problem.body1")}</p>
            <p>{t("problem.body2")}</p>
          </div>
        </section>

        <section aria-labelledby="built" className="mt-24 md:mt-32">
          <Eyebrow>{t("built.eyebrow")}</Eyebrow>
          <h2
            id="built"
            className="mt-4 max-w-[18ch] font-display text-[clamp(2rem,4vw,3.5rem)] leading-[0.98] tracking-[-0.04em]"
          >
            {t("built.title")}
          </h2>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2">
            {built.map((item) => (
              <li
                key={item.title}
                className="rounded-3xl border border-ink/10 border-t-4 border-t-[#15191D] bg-white p-7 md:p-8"
              >
                <h3 className="text-[1.25rem] font-semibold leading-snug tracking-[-0.01em]">{item.title}</h3>
                <p className="mt-3 leading-7 text-ink/75">{item.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section
          aria-labelledby="method"
          className="mt-24 rounded-3xl border-b-[6px] border-[#F5B800] bg-[#15191D] p-8 text-white md:mt-32 md:p-14"
        >
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div>
              <p className="text-[0.75rem] font-medium uppercase tracking-[0.18em] text-[#F5B800]">
                {t("method.eyebrow")}
              </p>
              <h2
                id="method"
                className="mt-4 max-w-[16ch] font-display text-[clamp(1.75rem,3.5vw,3rem)] leading-[1] tracking-[-0.04em]"
              >
                {t("method.title")}
              </h2>
              <p className="mt-6 max-w-[42ch] leading-7 text-white/80">{t("method.lead")}</p>
            </div>
            <ul className="grid gap-4 self-center">
              {method.map((line) => (
                <li key={line} className="flex gap-3 leading-7 text-white/85">
                  <span aria-hidden className="mt-2.5 size-2.5 shrink-0 rounded-sm bg-[#F5B800]" />
                  {line}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="status" className="mt-24 grid gap-10 md:mt-32 lg:grid-cols-2 lg:gap-16">
          <div>
            <Eyebrow>{t("now.eyebrow")}</Eyebrow>
            <h2
              id="status"
              className="mt-4 max-w-[16ch] font-display text-[clamp(2rem,4vw,3.5rem)] leading-[0.98] tracking-[-0.04em]"
            >
              {t("now.title")}
            </h2>
            <p className="mt-6 max-w-[46ch] text-[1.0625rem] leading-8 text-ink/80">{t("now.body")}</p>
            <p className="mt-4 max-w-[46ch] text-[1.0625rem] leading-8 text-ink/80">{t("now.model")}</p>
            <p className="mt-4 text-sm font-semibold text-ink">{t("now.helpsTitle")}</p>
            <ul className="mt-2 flex flex-wrap gap-2">
              {helps.map((item) => (
                <li key={item} className="rounded-full border border-ink/15 px-3 py-1 text-sm text-ink/80">
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Button
                href={TRASICUM_URL}
                external
                track={umamiEvent("product-click", { location: "product-page-bottom", product: "trasicum" })}
              >
                {t("cta")}
              </Button>
            </div>
          </div>
          <div className="rounded-3xl border border-ink/10 bg-white p-8 md:p-10">
            <h3 className="font-display text-[1.5rem] leading-tight tracking-[-0.03em]">{t("yours.title")}</h3>
            <p className="mt-4 max-w-[42ch] leading-7 text-ink/75">{t("yours.body")}</p>
            <div className="mt-8">
              <Button
                href={pathFor(locale, "contact")}
                variant="soft"
                track={umamiEvent("cta-quote", { location: "product-page" })}
              >
                {t("yours.cta")}
              </Button>
            </div>
          </div>
        </section>
      </Container>
    </main>
  );
}
