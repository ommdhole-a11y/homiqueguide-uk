"use client";

import PageMessage from "@/components/ui/PageMessage";

export default function ErrorPage({ retry }) {
  return (
    <PageMessage title="This page did not load" text="Something went wrong on our side. Try again, or open another page.">
      <button type="button" onClick={() => retry()} className="btn-primary mt-8 !px-6 !py-3 !text-base">Try again</button>
    </PageMessage>
  );
}
