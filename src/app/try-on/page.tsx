import { PageHeader } from '@/components/layout/page-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Camera, Shirt } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AR Try-On',
};

export default function ARTryOnPage() {
  return (
    <>
      <PageHeader
        title="Virtual Try-On"
        description="Use your camera to see how items look on you in augmented reality."
      />
      <Card>
        <CardContent className="p-8 text-center">
          <div className="mx-auto flex h-48 w-full max-w-md items-center justify-center rounded-lg border-2 border-dashed bg-muted">
            <Camera className="h-16 w-16 text-muted-foreground" />
          </div>
          <h3 className="mt-6 text-xl font-semibold">Camera Access Required</h3>
          <p className="mt-2 text-muted-foreground">
            Allow access to your camera to begin the AR try-on experience.
            <br />
            Your image is processed on your device and is not stored.
          </p>
          <Button size="lg" className="mt-6">
            <Shirt className="mr-2 h-5 w-5" /> Start AR Session
          </Button>
        </CardContent>
      </Card>
    </>
  );
}
