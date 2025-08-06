import Image from "next/image";
import Link from "next/link";
import { type Product } from "@/lib/types";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "./ui/button";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Card className="w-full h-full flex flex-col overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 ease-in-out bg-card">
      <Link href={`/menu/${product.id}`} className="flex-grow flex flex-col">
        <CardHeader className="p-0 border-b">
          <div className="aspect-square w-full relative">
            <Image
              src={product.image}
              alt={product.name}
              data-ai-hint={product.imageHint}
              fill
              className="object-cover"
            />
          </div>
        </CardHeader>
        <CardContent className="p-4 flex-grow">
          <CardTitle className="font-headline text-xl text-foreground mb-1">{product.name}</CardTitle>
          <CardDescription className="text-muted-foreground font-body">{product.description}</CardDescription>
        </CardContent>
        <CardFooter className="p-4 pt-0 flex justify-between items-center">
          <p className="text-lg font-bold text-primary font-headline">
            ${product.price.toFixed(2)}
          </p>
          <Button variant="secondary" size="sm">
            View
          </Button>
        </CardFooter>
      </Link>
    </Card>
  );
}
