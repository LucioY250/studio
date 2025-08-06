"use client";

import { useState } from "react";
import { type Product } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";

export default function ProductDetailsClient({ product }: { product: Product }) {
  const [size, setSize] = useState<string | undefined>(product.customization?.size?.[0]);
  const [milk, setMilk] = useState<string | undefined>(product.customization?.milk?.[0]);
  const { toast } = useToast();

  const handleAddToOrder = () => {
    toast({
      title: "Added to Order!",
      description: `${product.name} has been added to your order.`,
      duration: 3000,
    });
  };

  const hasCustomization = product.customization && (product.customization.size.length > 0 || product.customization.milk.length > 0);

  return (
    <div className="flex flex-col gap-6 pt-4">
      {hasCustomization && <Separator />}

      {product.customization?.size && product.customization.size.length > 0 && (
        <div className="grid gap-3">
          <Label className="text-md font-bold font-headline text-foreground">Size</Label>
          <RadioGroup value={size} onValueChange={setSize} className="flex flex-wrap gap-4">
            {product.customization.size.map((s) => (
              <div key={s} className="flex items-center space-x-2">
                <RadioGroupItem value={s} id={`size-${s}`} />
                <Label htmlFor={`size-${s}`} className="font-body cursor-pointer">{s}</Label>
              </div>
            ))}
          </RadioGroup>
        </div>
      )}

      {product.customization?.milk && product.customization.milk.length > 0 && (
        <div className="grid gap-3">
          <Label htmlFor="milk-select" className="text-md font-bold font-headline text-foreground">Milk Choice</Label>
          <Select value={milk} onValueChange={setMilk}>
            <SelectTrigger id="milk-select" className="w-full md:w-[240px] font-body">
              <SelectValue placeholder="Select a milk type" />
            </SelectTrigger>
            <SelectContent>
              {product.customization.milk.map((m) => (
                <SelectItem key={m} value={m} className="font-body">{m}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      )}

      {hasCustomization && <Separator />}

      <Button onClick={handleAddToOrder} size="lg" className="w-full md:w-auto md:self-start text-lg font-bold">
        Añadir al Carrito
      </Button>
    </div>
  );
}
