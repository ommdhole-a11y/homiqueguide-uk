import PageMessage from "@/components/ui/PageMessage";

export const metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return <PageMessage title="We can't find that page" text="The address may be wrong, or the page may have moved. Try one of these instead." />;
}
