type SectionHeadingProps = {
  english: string;
  japanese: string;
  sub?: string;
  className?: string;
  align?: "left" | "center";
};

export default function SectionHeading({
  english,
  japanese,
  sub,
  className = "",
  align = "center",
}: SectionHeadingProps) {
  return (
    <div
      className={`${align === "center" ? "text-center" : "text-left"} ${className}`}
    >
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
        {english}
      </p>
      <h2 className="mt-2 text-3xl font-bold tracking-tight text-gray-900">
        {japanese}
      </h2>
      {sub && <p className="mt-3 text-gray-600">{sub}</p>}
    </div>
  );
}
