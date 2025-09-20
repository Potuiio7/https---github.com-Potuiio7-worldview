import { PageHeader } from '@/components/layout/page-header';
import { destinations } from '@/lib/destinations';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlayCircle, Globe, Info } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export async function generateMetadata({ params }: { params: { id: string } }) {
  const destination = destinations.find((d) => d.id === params.id);
  return {
    title: destination ? `Explore: ${destination.name}` : 'Destination Not Found',
  };
}

export default function ARTourPage({ params }: { params: { id: string } }) {
  const destination = destinations.find((d) => d.id === params.id);

  if (!destination) {
    notFound();
  }

  const destinationImage = PlaceHolderImages.find(
    (img) => img.id === destination.imageId
  );


  return (
    <>
      <PageHeader
        title={destination.name}
        description={`Augmented Reality Tour: ${destination.description}`}
      />
      <div className="relative flex h-[60vh] w-full items-center justify-center overflow-hidden rounded-lg border bg-muted">
        <Image
          src={destinationImage?.imageUrl.replace('600/400', '1200/800') || ''}
          alt={`AR view of ${destination.name}`}
          fill
          className="object-cover opacity-30"
          data-ai-hint={destinationImage?.imageHint}
        />
        <div className="z-10 text-center">
          <h2 className="text-2xl font-semibold text-foreground mb-4">
            AR Experience Not Available
          </h2>
          <p className="text-muted-foreground mb-6">
            This is a placeholder for the immersive AR tour.
          </p>
          <Button size="lg">
            <PlayCircle className="mr-2 h-5 w-5" />
            Start Placeholder Tour
          </Button>
        </div>
      </div>
      <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Globe /> About {destination.name}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              A detailed history and cultural significance of {destination.name}{' '}
              would be presented here, narrated by an AI guide. Users can
              interact with points of interest in the AR environment.
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Info /> Tour Information
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              Tour length, available languages, and options for guided vs.
              free-roam exploration would be detailed here. You could even
              invite friends to join your session.
            </p>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
