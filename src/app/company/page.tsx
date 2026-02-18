import type { Metadata } from "next";
import Container from "@/components/Container";
import PageHero from "@/components/PageHero";
import FadeIn from "@/components/FadeIn";
import CTASection from "@/components/CTASection";
import { companyInfo, philosophy } from "@/content/company";

export const metadata: Metadata = { title: "会社概要" };

const infoRows = [
  { label: "会社名", value: companyInfo.name },
  { label: "代表者", value: companyInfo.president },
  { label: "設立", value: companyInfo.established },
  { label: "従業員数", value: companyInfo.employees },
  { label: "所在地", value: companyInfo.address },
  { label: "TEL", value: companyInfo.tel },
  { label: "FAX", value: companyInfo.fax },
  { label: "事業内容", value: companyInfo.business },
  { label: "主要取引先", value: companyInfo.clients.join("、") },
];

export default function CompanyPage() {
  return (
    <>
      <PageHero english="Company" title="会社概要" />

      <section className="py-20">
        <Container>
          <FadeIn>
            <dl className="divide-y divide-gray-200">
              {infoRows.map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-3 sm:gap-4"
                >
                  <dt className="text-sm font-semibold text-gray-900">
                    {row.label}
                  </dt>
                  <dd className="text-sm text-gray-600 sm:col-span-2">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </FadeIn>
        </Container>
      </section>

      <section className="bg-gray-50 py-20">
        <Container>
          <FadeIn>
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
                Philosophy
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-gray-900">
                経営理念
              </h2>
              <p className="mt-6 text-xl font-bold text-gray-900">
                {philosophy.catch}
              </p>
              <p className="mt-6 leading-relaxed text-gray-600">
                {philosophy.body}
              </p>
            </div>
          </FadeIn>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
