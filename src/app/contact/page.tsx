"use client";

import { useState } from "react";
import Container from "@/components/Container";
import PageHero from "@/components/PageHero";
import FadeIn from "@/components/FadeIn";

const inquiryTypes = [
  "配送のご相談",
  "お見積り依頼",
  "倉庫のご相談",
  "採用について",
  "その他",
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <PageHero
        english="Contact"
        title="お問い合わせ"
        sub="配送のご相談・お見積りなど、お気軽にお問い合わせください"
      />

      <section className="py-20">
        <Container>
          <FadeIn>
            <div className="mx-auto max-w-lg rounded-2xl border border-gray-200 bg-white p-8 text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
                Phone
              </p>
              <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900">
                準備中
              </p>
              <p className="mt-2 text-sm text-gray-600">
                受付時間: 8:00〜17:00（日曜・祝日を除く）
              </p>
            </div>
          </FadeIn>

          <FadeIn>
            <div className="mx-auto mt-12 max-w-2xl">
              <h2 className="text-center text-xl font-bold text-gray-900">
                メールでのお問い合わせ
              </h2>

              {submitted ? (
                <div className="mt-8 rounded-2xl bg-green-50 p-8 text-center">
                  <p className="text-lg font-bold text-green-800">
                    送信が完了しました
                  </p>
                  <p className="mt-2 text-sm text-green-700">
                    お問い合わせいただきありがとうございます。内容を確認の上、担当者よりご連絡いたします。
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-8 space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-900">
                      お名前 <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      className="mt-2 w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none transition-colors focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-900">
                      会社名
                    </label>
                    <input
                      type="text"
                      className="mt-2 w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none transition-colors focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-900">
                      メールアドレス <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      className="mt-2 w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none transition-colors focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-900">
                      電話番号
                    </label>
                    <input
                      type="tel"
                      className="mt-2 w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none transition-colors focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-900">
                      お問い合わせ種別 <span className="text-red-500">*</span>
                    </label>
                    <select
                      required
                      className="mt-2 w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none transition-colors focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
                      defaultValue=""
                    >
                      <option value="" disabled>
                        選択してください
                      </option>
                      {inquiryTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-900">
                      お問い合わせ内容 <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      required
                      rows={6}
                      className="mt-2 w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none transition-colors focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
                    />
                  </div>

                  <p className="text-sm text-gray-600">
                    <a
                      href="/privacy"
                      className="text-blue-600 underline hover:text-blue-700"
                    >
                      プライバシーポリシー
                    </a>
                    に同意の上、送信してください。
                  </p>

                  <button
                    type="submit"
                    className="w-full rounded-xl bg-blue-600 py-4 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-700"
                  >
                    送信する
                  </button>
                </form>
              )}
            </div>
          </FadeIn>
        </Container>
      </section>
    </>
  );
}
