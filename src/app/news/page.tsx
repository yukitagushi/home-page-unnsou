"use client";

import { useState } from "react";
import Container from "@/components/Container";
import PageHero from "@/components/PageHero";
import Badge from "@/components/Badge";
import FadeIn from "@/components/FadeIn";
import { newsItems, newsCategories } from "@/content/news";

export default function NewsPage() {
  const [activeCategory, setActiveCategory] = useState<string>("すべて");

  const filteredNews =
    activeCategory === "すべて"
      ? newsItems
      : newsItems.filter((item) => item.category === activeCategory);

  return (
    <>
      <PageHero english="News" title="お知らせ" />

      <section className="py-20">
        <Container>
          <FadeIn>
            <div className="flex flex-wrap gap-2">
              {newsCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    activeCategory === cat
                      ? "bg-blue-600 text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </FadeIn>

          <div className="mt-8 divide-y divide-gray-200">
            {filteredNews.map((item) => (
              <FadeIn key={item.slug}>
                <div className="py-6">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
                    <span className="shrink-0 text-sm text-gray-500">
                      {item.date}
                    </span>
                    <Badge category={item.category} />
                  </div>
                  <h3 className="mt-2 font-bold text-gray-900">{item.title}</h3>
                  <p className="mt-1 text-sm text-gray-600">{item.excerpt}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
