import Container from "./Container";

type PageHeroProps = {
  english: string;
  title: string;
  sub?: string;
};

export default function PageHero({ english, title, sub }: PageHeroProps) {
  return (
    <section className="bg-gray-50 py-16 sm:py-20">
      <Container>
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
          {english}
        </p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-gray-900">
          {title}
        </h1>
        {sub && <p className="mt-4 text-lg text-gray-600">{sub}</p>}
      </Container>
    </section>
  );
}
