"use client";

// A photo at the top of a page. It is a client component on purpose: React tells
// the browser to preload every eager <img> it finds in a server component, and
// it does so for pages that are only prefetched too. With plain <img> tags the
// home page downloaded the header photo of every page it links to (over 2 MB).
export default function Photo({ alt = "", ...rest }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img alt={alt} {...rest} />;
}
