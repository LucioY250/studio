import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import Link from 'next/link';

// Mock data for cart items
const cartItems = [
  { id: "vanilla-latte", name: "Vanilla Latte", price: 5.00, quantity: 1, size: "Mediano", milk: "Oat Milk" },
  { id: "almond-croissant", name: "Almond Croissant", price: 4.75, quantity: 2 },
];

const calculateSubtotal = () => {
  return cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
};

export default function CartPage() {
  const subtotal = calculateSubtotal();
  const tax = subtotal * 0.08; // 8% tax
  const total = subtotal + tax;

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="text-left mb-8">
        <h1 className="text-4xl md:text-5xl font-headline text-foreground">Tu Carrito</h1>
        <p className="mt-2 text-lg text-muted-foreground font-body">
          Revisa tu pedido antes de finalizar la compra.
        </p>
      </div>
      
      {cartItems.length > 0 ? (
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="font-headline">Artículos en tu pedido</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {cartItems.map((item, index) => (
                    <div key={item.id}>
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-bold text-lg text-foreground">{item.name}</p>
                          <p className="text-sm text-muted-foreground">Cantidad: {item.quantity}</p>
                          {item.size && <p className="text-sm text-muted-foreground">Tamaño: {item.size}</p>}
                          {item.milk && <p className="text-sm text-muted-foreground">Leche: {item.milk}</p>}
                        </div>
                        <p className="font-bold text-lg text-foreground">${(item.price * item.quantity).toFixed(2)}</p>
                      </div>
                      {index < cartItems.length - 1 && <Separator className="mt-4" />}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
          <div className="md:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="font-headline">Resumen del Pedido</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 font-body">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Impuestos</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <Separator />
                <div className="flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </CardContent>
              <CardFooter>
                <Button className="w-full" size="lg">Proceder al Pago</Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      ) : (
        <Card className="text-center py-16">
          <CardContent>
            <h2 className="text-2xl font-headline text-foreground">Tu carrito está vacío</h2>
            <p className="text-muted-foreground mt-2">Parece que no has añadido nada. ¡Explora nuestro menú!</p>
            <Button asChild className="mt-6">
              <Link href="/menu">Ir al Menú</Link>
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
