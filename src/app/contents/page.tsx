import type { Metadata } from "next";
import Image from "next/image";
import Container from "@/components/Container";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import FadeIn from "@/components/FadeIn";
import CTASection from "@/components/CTASection";
import { services, flowSteps } from "@/content/services";

export const metadata: Metadata = { title: "事業内容" };

export default function ContentsPage() {
  return (
    <>
      <PageHero
        english="Service"
        title="事業内容"
        sub="幅広い物流ニーズにワンストップで対応"
      />

      <section className="py-20">
        <Container>
          <div className="space-y-20">
            {services.map((service, index) => (
              <FadeIn key={service.number}>
                <div
                  className={`flex flex-col gap-8 md:flex-row md:items-center ${
                    index % 2 === 1 ? "md:flex-row-reverse" : ""
                  }`}
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl md:w-1/2">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                  <div className="md:w-1/2">
                    <span className="text-sm font-bold text-blue-600">
                      {service.number}
                    </span>
                    <h3 className="mt-1 text-2xl font-bold tracking-tight text-gray-900">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-gray-600">{service.subtitle}</p>
                    <ul className="mt-4 space-y-2">
                      {service.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2 text-sm text-gray-600"
                        >
                          <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </div>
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
              english="Flow"
              japanese="ご依頼の流れ"
              sub="お問い合わせから納品完了まで"
            />
          </FadeIn>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {flowSteps.map((step, index) => (
              <FadeIn key={step} delay={index * 0.05}>
                <div className="rounded-2xl border border-gray-200 bg-white p-6 text-center">
                  <span className="text-2xl font-bold text-blue-600">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="mt-2 text-sm font-semibold text-gray-900">
                    {step}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
