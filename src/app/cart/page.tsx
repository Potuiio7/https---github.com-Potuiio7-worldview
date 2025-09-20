import { PageHeader } from '@/components/layout/page-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ShoppingCart, ShoppingBag } from 'lucide-react';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Shopping Cart',
};

export default function CartPage() {
  return (
    <>
      <PageHeader
        title="Shopping Cart"
        description="Review your items and proceed to checkout."
      />
      <Card>
        <CardContent className="p-8 text-center">
          <ShoppingCart className="mx-auto h-16 w-16 text-muted-foreground" />
          <h3 className="mt-6 text-xl font-semibold">Your cart is empty</h3>
          <p className="mt-2 text-muted-foreground">
            Looks like you haven't added any items to your cart yet.
          </p>
          <Button asChild size="lg" className="mt-6">
            <Link href="/shop">
              <ShoppingBag className="mr-2 h-5 w-5" /> Start Shopping
            </Link>
          </Button>
        </CardContent>
      </Card>
    </>
  );
}
