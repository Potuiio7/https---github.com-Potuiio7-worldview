'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { Loader2, Sparkles } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import type { Metadata } from 'next';

import {
  generateOutfit,
  type GenerateOutfitOutput,
} from '@/ai/flows/outfit-generation-tool';
import { PageHeader } from '@/components/layout/page-header';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { destinations } from '@/lib/destinations';

const formSchema = z.object({
  destination: z.string().min(1, 'Please select a destination.'),
  userPreferences: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

export default function OutfitGeneratorPage() {
  const [result, setResult] = useState<GenerateOutfitOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      destination: '',
      userPreferences: '',
    },
  });

  async function onSubmit(values: FormValues) {
    setIsLoading(true);
    setResult(null);
    try {
      const response = await generateOutfit(values);
      setResult(response);
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to generate outfit. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <>
      <PageHeader
        title="AI Outfit Generator"
        description="Get outfit recommendations for your next virtual or real-world trip."
      />
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Describe Your Trip</CardTitle>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-6"
              >
                <FormField
                  control={form.control}
                  name="destination"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Destination</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a destination" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {destinations.map((d) => (
                            <SelectItem key={d.id} value={d.name}>
                              {d.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="userPreferences"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Preferences (Optional)</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="e.g., 'I prefer comfortable shoes', 'I like bright colors', 'Something for a fancy dinner'"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" disabled={isLoading} className="w-full">
                  {isLoading ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <Sparkles className="mr-2 h-4 w-4" />
                  )}
                  Generate Outfit
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>

        <div className="space-y-4">
          {isLoading && (
            <Card className="flex flex-col items-center justify-center p-8 text-center">
              <Sparkles className="h-12 w-12 animate-pulse text-muted-foreground" />
              <p className="mt-4 text-muted-foreground">
                Our AI stylist is putting together the perfect look...
              </p>
            </Card>
          )}

          {result && (
            <Card className="bg-secondary/50">
              <CardHeader>
                <CardTitle>{result.outfitSuggestion}</CardTitle>
                <CardDescription>{result.reasoning}</CardDescription>
              </CardHeader>
              <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {result.items.map((item, index) => (
                  <Card key={index} className="overflow-hidden bg-card">
                    <div className="relative h-48 w-full">
                      <Image
                        src={item.imageUrl}
                        alt={item.name}
                        fill
                        className="object-cover"
                        data-ai-hint={item.name}
                      />
                    </div>
                    <CardHeader className="p-4">
                      <CardTitle className="text-base">{item.name}</CardTitle>
                      <CardDescription className="text-xs">
                        {item.description}
                      </CardDescription>
                    </CardHeader>
                  </Card>
                ))}
              </CardContent>
            </Card>
          )}

          {!isLoading && !result && (
            <Card className="flex flex-col items-center justify-center border-dashed p-8 text-center">
              <Sparkles className="mb-4 h-12 w-12 text-muted-foreground" />
              <p className="text-muted-foreground">
                Your personalized outfit suggestion will appear here.
              </p>
            </Card>
          )}
        </div>
      </div>
    </>
  );
}
