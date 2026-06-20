import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useLocation } from "wouter";
import { useCreateProperty } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Building, MapPin, CheckCircle2, Home } from "lucide-react";
import { useState } from "react";

const propertySchema = z.object({
  title: z.string().min(10, "Title must be at least 10 characters"),
  listingType: z.enum(["buy", "rent"]),
  propertyType: z.enum(["apartment", "house", "villa", "plot", "commercial"]),
  price: z.coerce.number().min(1000, "Price must be at least 1,000"),
  city: z.enum(["Chandigarh", "Mohali"]),
  sector: z.string().min(2, "Sector/Phase is required"),
  address: z.string().min(10, "Full address is required"),
  bedrooms: z.coerce.number().min(0),
  bathrooms: z.coerce.number().min(0),
  areaSqft: z.coerce.number().min(50, "Area must be at least 50 sqft"),
  description: z.string().min(50, "Provide a detailed description (at least 50 chars)"),
  contactName: z.string().min(2, "Name is required"),
  contactPhone: z.string().min(10, "Valid phone number is required"),
});

export default function PostProperty() {
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const createProperty = useCreateProperty();
  const [isSuccess, setIsSuccess] = useState(false);

  const form = useForm<z.infer<typeof propertySchema>>({
    resolver: zodResolver(propertySchema),
    defaultValues: {
      title: "",
      listingType: "buy",
      propertyType: "apartment",
      price: 0,
      city: "Chandigarh",
      sector: "",
      address: "",
      bedrooms: 2,
      bathrooms: 2,
      areaSqft: 1000,
      description: "",
      contactName: "",
      contactPhone: "",
    },
  });

  const onSubmit = (values: z.infer<typeof propertySchema>) => {
    createProperty.mutate(
      { data: values },
      {
        onSuccess: () => {
          setIsSuccess(true);
          toast({
            title: "Property Listed!",
            description: "Your property has been successfully listed on Chandigarh Homes.",
          });
          window.scrollTo(0, 0);
        },
        onError: () => {
          toast({
            title: "Error",
            description: "Failed to list property. Please try again.",
            variant: "destructive",
          });
        },
      }
    );
  };

  if (isSuccess) {
    return (
      <div className="container mx-auto px-4 py-20 max-w-2xl text-center">
        <div className="bg-primary/10 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="h-12 w-12 text-primary" />
        </div>
        <h1 className="text-4xl font-serif font-bold text-foreground mb-4">Listing Successful!</h1>
        <p className="text-xl text-muted-foreground mb-8">
          Your property is now live and visible to thousands of potential buyers and tenants across the Tricity area.
        </p>
        <div className="flex gap-4 justify-center">
          <Button onClick={() => setLocation("/properties")} variant="outline" size="lg">
            View All Properties
          </Button>
          <Button onClick={() => setIsSuccess(false)} size="lg" className="bg-primary">
            List Another Property
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-muted/30 min-h-screen py-12">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="mb-8 text-center">
          <h1 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-3">Post Your Property</h1>
          <p className="text-muted-foreground text-lg">Reach the right buyers and tenants in Chandigarh and Mohali.</p>
        </div>

        <Card className="shadow-lg border-border/50">
          <CardHeader className="bg-card border-b pb-6">
            <CardTitle className="text-xl flex items-center gap-2">
              <Home className="h-5 w-5 text-primary" /> Property Details
            </CardTitle>
            <CardDescription>Fill in the specifics of the property you want to list.</CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                
                {/* Basic Info */}
                <div className="space-y-4">
                  <h3 className="font-semibold text-lg border-b pb-2">Basic Information</h3>
                  
                  <FormField
                    control={form.control}
                    name="title"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Property Title *</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g. Premium 3BHK Park Facing Apartment" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="listingType"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Listing Type *</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select type" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="buy">For Sale</SelectItem>
                              <SelectItem value="rent">For Rent</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="propertyType"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Property Type *</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select property type" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="apartment">Apartment / Flat</SelectItem>
                              <SelectItem value="house">Independent House</SelectItem>
                              <SelectItem value="villa">Villa</SelectItem>
                              <SelectItem value="plot">Plot / Land</SelectItem>
                              <SelectItem value="commercial">Commercial</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="price"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Price (₹) *</FormLabel>
                        <FormControl>
                          <Input type="number" placeholder="Enter amount in Rupees" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                {/* Location */}
                <div className="space-y-4 pt-4">
                  <h3 className="font-semibold text-lg border-b pb-2 flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-primary" /> Location
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="city"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>City *</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select city" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="Chandigarh">Chandigarh</SelectItem>
                              <SelectItem value="Mohali">Mohali</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="sector"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Sector / Phase *</FormLabel>
                          <FormControl>
                            <Input placeholder="e.g. Sector 15 or Phase 7" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="address"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Full Address *</FormLabel>
                        <FormControl>
                          <Textarea placeholder="House/Flat number, building name, street..." {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                {/* Features */}
                <div className="space-y-4 pt-4">
                  <h3 className="font-semibold text-lg border-b pb-2 flex items-center gap-2">
                    <Building className="h-5 w-5 text-primary" /> Features & Description
                  </h3>
                  
                  <div className="grid grid-cols-3 gap-4">
                    <FormField
                      control={form.control}
                      name="bedrooms"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Bedrooms</FormLabel>
                          <FormControl>
                            <Input type="number" min="0" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="bathrooms"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Bathrooms</FormLabel>
                          <FormControl>
                            <Input type="number" min="0" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="areaSqft"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Area (Sqft) *</FormLabel>
                          <FormControl>
                            <Input type="number" min="0" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="description"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Property Description *</FormLabel>
                        <FormControl>
                          <Textarea 
                            className="min-h-[120px]" 
                            placeholder="Describe the property's key selling points, nearby landmarks, facing, etc." 
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                {/* Contact */}
                <div className="space-y-4 pt-4">
                  <h3 className="font-semibold text-lg border-b pb-2">Owner / Agent Details</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="contactName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Name *</FormLabel>
                          <FormControl>
                            <Input placeholder="Your full name" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="contactPhone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Phone Number *</FormLabel>
                          <FormControl>
                            <Input placeholder="10-digit mobile number" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>

                <Button 
                  type="submit" 
                  size="lg" 
                  className="w-full h-12 text-lg font-semibold bg-secondary hover:bg-secondary/90"
                  disabled={createProperty.isPending}
                >
                  {createProperty.isPending ? "Submitting Listing..." : "Post Property Listing"}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
