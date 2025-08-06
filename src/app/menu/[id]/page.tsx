import { getProductById } from "@/lib/data";
import { notFound } from "next/navigation";
import Image from "next/image";
import ProductDetailsClient from "./product-details-client";
import { Badge } from "@/components/ui/badge";

type ProductPageProps = {
  params: {
    id: string;
  };
};

export default async function ProductPage({ params }: ProductPageProps) {
  const product = await getProductById(params.id);

  if (!product) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8 md:py-16">
      <div className="grid md:grid-cols-2 gap-8 lg:gap-16 items-start">
        <div className="w-full aspect-square relative rounded-lg overflow-hidden shadow-lg">
          <Image
            src={product.image}
            alt={product.name}
            data-ai-hint={product.imageHint}
            fill
            className="object-cover"
          />
        </div>
        
        <div className="flex flex-col gap-4">
          <h1 className="text-4xl lg:text-5xl font-headline text-foreground">
            {product.name}
          </h1>
          <p className="text-2xl font-headline text-primary">
            ${product.price.toFixed(2)}
          </p>
          <p className="text-lg text-muted-foreground font-body leading-relaxed">
            {product.longDescription}
          </p>

          {product.ingredients && product.ingredients.length > 0 && (
            <div>
              <h3 className="text-md font-bold font-headline text-foreground mb-2">Ingredients</h3>
              <div className="flex flex-wrap gap-2">
                {product.ingredients.map((ingredient) => (
                  <Badge key={ingredient} variant="secondary" className="font-body">{ingredient}</Badge>
                ))}
              </div>
            </div>
          )}

          <ProductDetailsClient product={product} />

        </div>
      </div>
    </div>
  );
}
