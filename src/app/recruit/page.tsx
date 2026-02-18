import type { Metadata } from "next";
import Container from "@/components/Container";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import Button from "@/components/Button";
import FadeIn from "@/components/FadeIn";
import { positions, benefits, requirements } from "@/content/recruit";

export const metadata: Metadata = { title: "採用情報" };

const requirementRows = [
  { label: "勤務地", value: requirements.location },
  { label: "勤務時間", value: requirements.hours },
  { label: "休日・休暇", value: requirements.holidays },
  { label: "給与", value: requirements.salary },
  { label: "福利厚生", value: requirements.welfare },
];

export default function RecruitPage() {
  return (
    <>
      <PageHero
        english="Recruit"
        title="採用情報"
        sub="私たちと一緒に、地域の物流を支えませんか"
      />

      <section className="py-20">
        <Container>
          <FadeIn>
            <SectionHeading
              english="Positions"
              japanese="募集職種"
              sub="現在募集中のポジション"
            />
          </FadeIn>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {positions.map((pos, index) => (
              <FadeIn key={pos.title} delay={index * 0.1}>
                <div className="rounded-2xl border border-gray-200 bg-white p-6">
                  <span className="inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
                    {pos.type}
                  </span>
                  <h3 className="mt-3 text-lg font-bold text-gray-900">
                    {pos.title}
                  </h3>
                  <p className="mt-2 text-sm text-gray-600">
                    {pos.description}
                  </p>
                  <ul className="mt-4 space-y-1">
                    {pos.qualifications.map((q) => (
                      <li
                        key={q}
                        className="flex items-start gap-2 text-sm text-gray-600"
                      >
                        <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                        {q}
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-gray-50 py-20">
        <Container>
          <FadeIn>
            <SectionHeading
              english="Benefits"
              japanese="働く環境・待遇"
              sub="安心して長く働ける環境を整えています"
            />
          </FadeIn>
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {benefits.map((b, index) => (
              <FadeIn key={b.title} delay={index * 0.1}>
                <div className="rounded-2xl border border-gray-200 bg-white p-6">
                  <h3 className="text-lg font-bold text-gray-900">{b.title}</h3>
                  <p className="mt-2 text-sm text-gray-600">{b.description}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <FadeIn>
            <SectionHeading english="Requirements" japanese="募集要項" />
            <dl className="mx-auto mt-12 max-w-2xl divide-y divide-gray-200">
              {requirementRows.map((row) => (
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
        <Container className="text-center">
          <FadeIn>
            <h2 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
              ご応募・お問い合わせ
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-gray-600">
              採用に関するご質問やご応募は、お電話またはお問い合わせフォームからお気軽にご連絡ください。
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button href="/contact">お問い合わせフォーム</Button>
            </div>
          </FadeIn>
        </Container>
      </section>
    </>
  );
}
