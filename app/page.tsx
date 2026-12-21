import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { showcase } from "@/lib/catalog";
import { Tile } from "@/components/demo";
export default function Home() {
  return (
    <main className="wrap wall">
      <section className="intro">
        <h1>Felix UI</h1>
        <p>
          Compact React components for everyday interactions. Built on Base UI.
        </p>
        <Link className="browse" href="/components">
          Browse components <ArrowRight size={16} />
        </Link>
      </section>
      {showcase.map((item) => (
        <Tile key={item.slug} item={item} />
      ))}
    </main>
  );
}
