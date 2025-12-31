import { Container } from "./layout/Container";

export function PlaceholderPage({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <Container>
      <div className="py-16">
        <h1 className="text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl">{title}</h1>
        <p className="mt-2 max-w-2xl text-sm text-gray-600">
          {description ?? "This page is a placeholder route so navigation works on refresh and direct links."}
        </p>
      </div>
    </Container>
  );
}
