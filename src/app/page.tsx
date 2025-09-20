import Image from 'next/image';
import { PageHeader } from '@/components/layout/page-header';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { destinations } from '@/lib/destinations';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function HomePage() {
  return (
    <>
      <PageHeader
        title="Explore Destinations"
        description="Embark on a virtual journey to iconic landmarks around the globe."
      />
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {destinations.map((destination) => {
          const destinationImage = PlaceHolderImages.find(
            (img) => img.id === destination.imageId
          );
          return (
            <Card
              key={destination.id}
              className="flex flex-col overflow-hidden transition-shadow hover:shadow-lg"
            >
              <div className="relative h-56 w-full">
                <Image
                  src={destinationImage?.imageUrl || ''}
                  alt={destination.name}
                  fill
                  className="object-cover"
                  data-ai-hint={destinationImage?.imageHint || ''}
                />
              </div>
              <CardHeader>
                <CardTitle>{destination.name}</CardTitle>
                <CardDescription>{destination.description}</CardDescription>
              </CardHeader>
              <CardFooter className="mt-auto bg-card">
                <Button asChild className="w-full">
                  <Link href={`/explore/${destination.id}`}>
                    Explore in AR <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </>
  );
}
