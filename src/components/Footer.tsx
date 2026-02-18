import Link from "next/link";
import Container from "./Container";

const menuLinks = [
  { label: "会社概要", href: "/company" },
  { label: "事業内容", href: "/contents" },
  { label: "輸送実績", href: "/product" },
  { label: "採用情報", href: "/recruit" },
];

const infoLinks = [
  { label: "お知らせ", href: "/news" },
  { label: "お問い合わせ", href: "/contact" },
  { label: "プライバシーポリシー", href: "/privacy" },
];

export default function Footer() {
  return (
    <footer className="bg-gray-900 py-16 text-gray-300">
      <Container>
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
          {/* Company info */}
          <div>
            <p className="text-lg font-bold text-white">岩泉運送</p>
            <p className="mt-4 text-sm leading-relaxed">
              岩手県下閉伊郡岩泉町
              <br />
              一般貨物自動車運送事業
            </p>
          </div>

          {/* Menu */}
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gray-400">
              Menu
            </p>
            <ul className="mt-4 space-y-3">
              {menuLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Info */}
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gray-400">
              Information
            </p>
            <ul className="mt-4 space-y-3">
              {infoLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-gray-800 pt-8 text-center text-xs text-gray-500">
          &copy; {new Date().getFullYear()} 岩泉運送. All rights reserved.
        </div>
      </Container>
    </footer>
  );
}
