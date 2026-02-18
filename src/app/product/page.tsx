import type { Metadata } from "next";
import Image from "next/image";
import Container from "@/components/Container";
import PageHero from "@/components/PageHero";
import Button from "@/components/Button";
import FadeIn from "@/components/FadeIn";
import CTASection from "@/components/CTASection";
import { products } from "@/content/products";

export const metadata: Metadata = { title: "輸送実績" };

export default function ProductPage() {
  return (
    <>
      <PageHero
        english="Products"
        title="輸送実績"
        sub="多様な輸送ニーズにお応えしてきた実績をご紹介"
      />

      <section className="py-20">
        <Container>
          <div className="space-y-24">
            {products.map((product) => (
              <FadeIn key={product.number}>
                <div>
                  <div className="relative aspect-[21/9] w-full overflow-hidden rounded-2xl">
                    <Image
                      src={product.image}
                      alt={product.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="mt-8">
                    <span className="text-sm font-bold text-blue-600">
                      {product.number}
                    </span>
                    <h2 className="mt-1 text-2xl font-bold tracking-tight text-gray-900">
                      {product.title}
                    </h2>
                    <p className="mt-4 max-w-2xl text-gray-600">
                      {product.description}
                    </p>
                    <ul className="mt-4 space-y-2">
                      {product.specs.map((spec) => (
                        <li
                          key={spec}
                          className="flex items-start gap-2 text-sm text-gray-600"
                        >
                          <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                          {spec}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-6">
                      <Button href="/contact" variant="outline">
                        この輸送について問い合わせる
                      </Button>
                    </div>
                  </div>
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
