import { getProductsByCategory } from "@/lib/data";
import ProductCard from "@/components/product-card";

export default async function MenuPage() {
  const productsByCat = await getProductsByCategory();

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-headline text-foreground">Our Menu</h1>
        <p className="mt-2 text-lg text-muted-foreground max-w-2xl mx-auto font-body">
          Discover our curated selection of handcrafted coffees and fresh pastries.
        </p>
      </div>

      <div className="space-y-16">
        {productsByCat.map(({ category, products }) => (
          products.length > 0 && (
            <section key={category.id}>
              <h2 className="text-3xl font-headline text-foreground mb-2">{category.name}</h2>
              <p className="text-muted-foreground mb-6 font-body">{category.description}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </section>
          )
        ))}
      </div>
    </div>
  );
}
