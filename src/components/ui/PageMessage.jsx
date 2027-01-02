import Link from "next/link";
import { ArrowRight } from "lucide-react";

const LINKS = [["Home", "/"], ["Property guides", "/advisor"], ["Calculators", "/calculators"], ["Blog", "/blog"]];

// Shown in place of a page that is missing or did not load. children: a button.
export default function PageMessage({ title, text, children }) {
  return (
    <div className="bg-gradient-to-b from-primary-light to-white">
      <div className="container-site py-20 sm:py-28">
        <h1 className="max-w-2xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">{title}</h1>
        <p className="mt-5 max-w-xl text-lg leading-8">{text}</p>
        {children}
        <ul className="mt-9 flex flex-wrap gap-x-8 gap-y-4">
          {LINKS.map(([label, href]) => (
            <li key={href}><Link href={href} className="inline-flex items-center gap-2 py-1 font-semibold text-primary hover:text-primary-hover hover:underline">{label} <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link></li>
          ))}
        </ul>
      </div>
    </div>
  );
}
