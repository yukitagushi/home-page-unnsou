import Image from "next/image";
import Link from "next/link";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import Button from "@/components/Button";
import FadeIn from "@/components/FadeIn";
import { newsItems } from "@/content/news";
import { products } from "@/content/products";

export default function Home() {
  const latestNews = newsItems[0];

  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[80vh] items-center">
        <Image
          src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=1920&q=80"
          alt="岩泉運送のトラック"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/40" />
        <Container className="relative z-10">
          <FadeIn>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-400">
              Iwaizumi Transport
            </p>
            <h1 className="mt-4 max-w-2xl text-5xl font-bold leading-tight tracking-tight text-white sm:text-6xl">
              安心と信頼で届ける、
              <br />
              確かな物流
            </h1>
            <p className="mt-6 max-w-xl text-lg text-gray-300">
              岩手県岩泉町を拠点に、一般貨物運送からチャーター便まで。
              お客様の大切な荷物を、安全・確実にお届けします。
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Button href="/contact">お問い合わせ</Button>
              <Button href="/contents" variant="secondary">
                事業内容を見る
              </Button>
            </div>
          </FadeIn>
        </Container>
        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
          <div className="flex flex-col items-center gap-2 text-white/60">
            <span className="text-xs tracking-[0.2em]">SCROLL</span>
            <div className="h-8 w-px bg-white/40" />
          </div>
        </div>
      </section>

      {/* News */}
      <section className="py-12">
        <Container>
          <FadeIn>
            <div className="flex items-center justify-between border-b border-gray-200 pb-4">
              <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
                News
              </h2>
              <Link
                href="/news"
                className="text-sm font-medium text-gray-600 transition-colors hover:text-blue-600"
              >
                VIEW MORE →
              </Link>
            </div>
            {latestNews && (
              <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-6">
                <span className="shrink-0 text-sm text-gray-500">
                  {latestNews.date}
                </span>
                <p className="text-sm text-gray-900">{latestNews.title}</p>
              </div>
            )}
          </FadeIn>
        </Container>
      </section>

      {/* About us */}
      <section className="bg-gray-50 py-20">
        <Container>
          <FadeIn>
            <SectionHeading
              english="About us"
              japanese="私たちについて"
              sub="岩手県岩泉町を拠点に、地域の物流を支えています"
            />
            <p className="mx-auto mt-8 max-w-2xl text-center leading-relaxed text-gray-600">
              岩泉運送は、岩手県下閉伊郡岩泉町を拠点に一般貨物運送事業を展開しています。
              地域に根ざした運送会社として、小口配送から大口輸送、チャーター便まで幅広いニーズにお応えし、
              お客様の物流を確実にサポートいたします。
            </p>
            <div className="mt-8 text-center">
              <Button href="/company" variant="outline">
                会社概要を見る
              </Button>
            </div>
          </FadeIn>
        </Container>
      </section>

      {/* Products */}
      <section className="py-20">
        <Container>
          <FadeIn>
            <SectionHeading
              english="Products"
              japanese="輸送実績"
              sub="幅広い輸送ニーズにお応えしています"
            />
          </FadeIn>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product, index) => (
              <FadeIn key={product.number} delay={index * 0.1}>
                <div className="group overflow-hidden rounded-2xl border border-gray-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={product.image}
                      alt={product.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute left-4 top-4 rounded-full bg-blue-600 px-3 py-1 text-xs font-bold text-white">
                      {product.number}
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-gray-900">
                      {product.title}
                    </h3>
                    <p className="mt-2 text-sm text-gray-600 line-clamp-2">
                      {product.description}
                    </p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Button href="/product" variant="outline">
              輸送実績一覧を見る
            </Button>
          </div>
        </Container>
      </section>

      {/* Contact */}
      <section className="bg-gray-900 py-20">
        <Container className="text-center">
          <FadeIn>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-400">
              Contact
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white">
              まずはお気軽にご相談ください
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-gray-400">
              配送のご相談・お見積りなど、お気軽にお問い合わせください。
            </p>
            <div className="mt-8">
              <Button href="/contact">お問い合わせはこちら</Button>
            </div>
          </FadeIn>
        </Container>
      </section>
    </>
  );
}
