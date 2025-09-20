import Image from 'next/image';
import { PageHeader } from '@/components/layout/page-header';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { products } from '@/lib/products';
import { ShoppingCart } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Shop',
};

export default function ShopPage() {
  return (
    <>
      <PageHeader
        title="Marketplace"
        description="Discover unique cultural items and fashion from around the world."
      />
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {products.map((product) => {
          const productImage = PlaceHolderImages.find(
            (img) => img.id === product.imageId
          );
          return (
            <Card
              key={product.id}
              className="flex flex-col overflow-hidden transition-shadow hover:shadow-lg"
            >
              <div className="relative h-56 w-full">
                <Image
                  src={productImage?.imageUrl || ''}
                  alt={product.name}
                  fill
                  className="object-cover"
                  data-ai-hint={productImage?.imageHint || ''}
                />
              </div>
              <CardHeader>
                <CardTitle>{product.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-lg font-semibold text-foreground">
                  ${product.price.toFixed(2)}
                </p>
              </CardContent>
              <CardFooter className="mt-auto bg-card">
                <Button className="w-full">
                  <ShoppingCart className="mr-2 h-4 w-4" /> Add to Cart
                </Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </>
  );
}
