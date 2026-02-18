import Container from "./Container";
import Button from "./Button";

type CTASectionProps = {
  heading?: string;
  text?: string;
  buttonText?: string;
  buttonHref?: string;
  secondButtonText?: string;
  secondButtonHref?: string;
};

export default function CTASection({
  heading = "お気軽にお問い合わせください",
  text = "配送のご相談・お見積りなど、まずはお気軽にご連絡ください。",
  buttonText = "お問い合わせはこちら",
  buttonHref = "/contact",
  secondButtonText,
  secondButtonHref,
}: CTASectionProps) {
  return (
    <section className="bg-gray-50 py-20">
      <Container className="text-center">
        <h2 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
          {heading}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-gray-600">{text}</p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button href={buttonHref}>{buttonText}</Button>
          {secondButtonText && secondButtonHref && (
            <Button href={secondButtonHref} variant="secondary">
              {secondButtonText}
            </Button>
          )}
        </div>
      </Container>
    </section>
  );
}
