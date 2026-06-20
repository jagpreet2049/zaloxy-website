import { useState } from "react";
import { useRoute } from "wouter";
import { 
  useGetProperty, 
  getGetPropertyQueryKey,
  useGetSimilarProperties,
  getGetSimilarPropertiesQueryKey,
  useCreateInquiry 
} from "@workspace/api-client-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { formatIndianCurrency } from "@/lib/utils";
import { PropertyCard, PropertyCardSkeleton } from "@/components/property-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { 
  MapPin, 
  BedDouble, 
  Bath, 
  Square, 
  Building, 
  Phone, 
  User, 
  CalendarDays, 
  CheckCircle2, 
  ArrowLeft,
  Share2
} from "lucide-react";
import { Link } from "wouter";
import { format } from "date-fns";

const inquirySchema = z.object({
  name: z.string().min(2, "Name is required"),
  phone: z.string().min(10, "Valid phone number required"),
  email: z.string().email("Valid email required").optional().or(z.literal("")),
  message: z.string().min(10, "Please provide a brief message"),
});

export default function PropertyDetail() {
  const [, params] = useRoute("/properties/:id");
  const propertyId = params?.id ? parseInt(params.id) : 0;
  const { toast } = useToast();

  const { data: property, isLoading, isError } = useGetProperty(propertyId, {
    query: {
      enabled: !!propertyId,
      queryKey: getGetPropertyQueryKey(propertyId)
    }
  });

  const { data: similarProperties, isLoading: similarLoading } = useGetSimilarProperties(propertyId, {
    query: {
      enabled: !!propertyId,
      queryKey: getGetSimilarPropertiesQueryKey(propertyId)
    }
  });

  const createInquiry = useCreateInquiry();
  const [inquirySent, setInquirySent] = useState(false);

  const form = useForm<z.infer<typeof inquirySchema>>({
    resolver: zodResolver(inquirySchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      message: "I am interested in this property and would like to schedule a visit or get more information.",
    },
  });

  const onSubmitInquiry = (values: z.infer<typeof inquirySchema>) => {
    createInquiry.mutate(
      { 
        data: { 
          propertyId,
          ...values,
          email: values.email || undefined 
        } 
      },
      {
        onSuccess: () => {
          setInquirySent(true);
          form.reset();
        },
        onError: () => {
          toast({
            title: "Failed to send inquiry",
            description: "Please try again later or contact directly.",
            variant: "destructive",
          });
        }
      }
    );
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: property?.title,
        url: window.location.href,
      }).catch(console.error);
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast({
        title: "Link copied!",
        description: "Property link copied to clipboard.",
      });
    }
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Skeleton className="h-8 w-32 mb-6" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <Skeleton className="h-[400px] w-full rounded-xl" />
            <Skeleton className="h-12 w-3/4" />
            <Skeleton className="h-6 w-1/2" />
            <div className="flex gap-4">
              <Skeleton className="h-20 w-full" />
              <Skeleton className="h-20 w-full" />
              <Skeleton className="h-20 w-full" />
            </div>
            <Skeleton className="h-40 w-full" />
          </div>
          <div className="lg:col-span-1">
            <Skeleton className="h-[500px] w-full rounded-xl" />
          </div>
        </div>
      </div>
    );
  }

  if (isError || !property) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-3xl font-serif font-bold mb-4">Property Not Found</h1>
        <p className="text-muted-foreground mb-8">The property you are looking for does not exist or has been removed.</p>
        <Link href="/properties">
          <Button>Back to Properties</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-background min-h-screen pb-20">
      <div className="bg-muted/30 border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/properties">
            <Button variant="ghost" size="sm" className="gap-2 -ml-3 text-muted-foreground hover:text-foreground">
              <ArrowLeft className="h-4 w-4" /> Back to Search
            </Button>
          </Link>
          <Button variant="outline" size="sm" className="gap-2" onClick={handleShare}>
            <Share2 className="h-4 w-4" /> Share
          </Button>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Header & Badges */}
            <div>
              <div className="flex flex-wrap gap-2 mb-4">
                <Badge className="bg-primary hover:bg-primary text-white text-sm px-3 py-1">
                  {property.listingType.toUpperCase()}
                </Badge>
                <Badge variant="secondary" className="text-sm px-3 py-1 uppercase tracking-wider">
                  {property.propertyType}
                </Badge>
                {property.isFeatured && (
                  <Badge variant="outline" className="text-sm px-3 py-1 bg-yellow-50 text-yellow-700 border-yellow-200">
                    FEATURED
                  </Badge>
                )}
              </div>
              <h1 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
                {property.title}
              </h1>
              <div className="flex items-center text-muted-foreground mb-6 text-lg">
                <MapPin className="h-5 w-5 mr-2 text-primary" />
                {property.address}, {property.sector}, {property.city}
              </div>
            </div>

            {/* Images */}
            <div className="rounded-xl overflow-hidden bg-muted aspect-[16/9] md:aspect-[21/9] relative border">
              <img 
                src={property.images && property.images.length > 0 ? property.images[0] : "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1600"} 
                alt={property.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-4 left-4 bg-background/90 backdrop-blur text-foreground px-4 py-2 rounded-lg shadow-lg font-bold text-2xl">
                {formatIndianCurrency(property.price, property.listingType as any)}
              </div>
            </div>

            {/* Key Features Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <Card className="bg-muted/20 border-none shadow-none">
                <CardContent className="p-4 flex flex-col items-center justify-center text-center">
                  <BedDouble className="h-6 w-6 text-primary mb-2" />
                  <p className="text-xl font-bold">{property.bedrooms}</p>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider">Bedrooms</p>
                </CardContent>
              </Card>
              <Card className="bg-muted/20 border-none shadow-none">
                <CardContent className="p-4 flex flex-col items-center justify-center text-center">
                  <Bath className="h-6 w-6 text-primary mb-2" />
                  <p className="text-xl font-bold">{property.bathrooms}</p>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider">Bathrooms</p>
                </CardContent>
              </Card>
              <Card className="bg-muted/20 border-none shadow-none">
                <CardContent className="p-4 flex flex-col items-center justify-center text-center">
                  <Square className="h-6 w-6 text-primary mb-2" />
                  <p className="text-xl font-bold">{property.areaSqft}</p>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider">Square Feet</p>
                </CardContent>
              </Card>
              <Card className="bg-muted/20 border-none shadow-none">
                <CardContent className="p-4 flex flex-col items-center justify-center text-center">
                  <Building className="h-6 w-6 text-primary mb-2" />
                  <p className="text-lg font-bold capitalize truncate w-full">{property.propertyType}</p>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider">Property Type</p>
                </CardContent>
              </Card>
            </div>

            {/* Description */}
            <div className="prose prose-stone dark:prose-invert max-w-none">
              <h3 className="text-2xl font-serif font-semibold border-b pb-2 mb-4">Description</h3>
              <div className="whitespace-pre-line text-muted-foreground leading-relaxed">
                {property.description}
              </div>
            </div>

            {/* Amenities */}
            {property.amenities && property.amenities.length > 0 && (
              <div>
                <h3 className="text-2xl font-serif font-semibold border-b pb-2 mb-4">Amenities</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {property.amenities.map((amenity, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-muted-foreground">
                      <CheckCircle2 className="h-4 w-4 text-primary" />
                      <span>{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="flex items-center gap-2 text-sm text-muted-foreground pt-4 border-t">
              <CalendarDays className="h-4 w-4" />
              Listed on {format(new Date(property.createdAt), 'MMMM d, yyyy')}
            </div>

          </div>

          {/* Sidebar / Sticky Inquiry Form */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              <Card className="border-border/60 shadow-lg">
                <CardHeader className="bg-primary/5 border-b">
                  <CardTitle className="font-serif text-xl">Contact the Owner</CardTitle>
                  <CardDescription>
                    Fill out this form to express your interest.
                  </CardDescription>
                </CardHeader>
                <CardContent className="p-6">
                  {inquirySent ? (
                    <div className="text-center py-6">
                      <div className="bg-green-100 text-green-700 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                        <CheckCircle2 className="h-8 w-8" />
                      </div>
                      <h4 className="text-lg font-bold mb-2">Inquiry Sent!</h4>
                      <p className="text-sm text-muted-foreground mb-6">
                        Your message has been sent to the property owner. They will contact you shortly.
                      </p>
                      <Button variant="outline" className="w-full" onClick={() => setInquirySent(false)}>
                        Send Another Message
                      </Button>
                    </div>
                  ) : (
                    <Form {...form}>
                      <form onSubmit={form.handleSubmit(onSubmitInquiry)} className="space-y-4">
                        <FormField
                          control={form.control}
                          name="name"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Your Name</FormLabel>
                              <FormControl>
                                <Input placeholder="John Doe" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="phone"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Phone Number</FormLabel>
                              <FormControl>
                                <Input placeholder="+91 98765 43210" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="email"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Email (Optional)</FormLabel>
                              <FormControl>
                                <Input type="email" placeholder="john@example.com" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="message"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Message</FormLabel>
                              <FormControl>
                                <Textarea className="min-h-[100px]" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <Button type="submit" className="w-full bg-secondary hover:bg-secondary/90 text-lg py-6" disabled={createInquiry.isPending}>
                          {createInquiry.isPending ? "Sending..." : "Send Inquiry"}
                        </Button>
                      </form>
                    </Form>
                  )}
                </CardContent>
              </Card>

              {/* Owner details card */}
              <Card className="border-border/60">
                <CardContent className="p-6">
                  <h4 className="font-semibold text-sm text-muted-foreground uppercase tracking-wider mb-4">Listed By</h4>
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                      <User className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="font-bold text-lg">{property.contactName}</p>
                      <div className="flex items-center text-muted-foreground text-sm">
                        <Phone className="h-3 w-3 mr-2" />
                        {property.contactPhone}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        {/* Similar Properties */}
        <div className="mt-20 pt-10 border-t">
          <h2 className="text-3xl font-serif font-bold mb-8">Similar Properties</h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {similarLoading ? (
              Array(4).fill(0).map((_, i) => <PropertyCardSkeleton key={i} />)
            ) : similarProperties && similarProperties.length > 0 ? (
              similarProperties.slice(0, 4).map((prop) => (
                <PropertyCard key={prop.id} property={prop} />
              ))
            ) : (
              <div className="col-span-full py-12 text-center text-muted-foreground border-2 border-dashed rounded-xl">
                No similar properties found in this area.
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
