import Hero from "@/components/Hero/Hero";
import ProductHighlights from "./components/ProductHighlights/ProductHighlights";

export default function Home() {
  return (
    <main>
      <section className=" container mx-auto px-3">
         <Hero/>
      </section>
      <section className=" container mx-auto px-3">
        <ProductHighlights/>
      </section>
    </main>
  )
}
