import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

// Function to validate phone number format
const isValidPhoneFormat = (phone: string) => {
  // Strip all non-digit characters
  const digitsOnly = phone.replace(/\D/g, '');

  // Check if we have exactly 10 digits
  if (digitsOnly.length !== 10) return false;

  // Check if the format matches common patterns:
  // xxx-xxx-xxxx
  // (xxx) xxx-xxxx
  // xxxxxxxxxx
  const validFormats = [
    /^\d{10}$/, // xxxxxxxxxx
    /^\d{3}-\d{3}-\d{4}$/, // xxx-xxx-xxxx
    /^\(\d{3}\)\s?\d{3}-\d{4}$/, // (xxx) xxx-xxxx or (xxx)xxx-xxxx
  ];

  return validFormats.some(pattern => pattern.test(phone));
};

const applicationSchema = z.object({
  firstName: z.string().min(2, {
    message: "First name must be at least 2 characters"
  }).nonempty("First name is required"),
  lastName: z.string().min(2, {
    message: "Last name must be at least 2 characters"
  }).nonempty("Last name is required"),
  email: z.string().email("Please enter a valid email address").nonempty("Email is required"),
  phone: z.string()
    .refine(
      (val) => isValidPhoneFormat(val),
      "Please enter a valid phone number (10 digits). Accepted formats: 1234567890, 123-456-7890, (123) 456-7890"
    ),
  address: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  zipCode: z.string().optional(),
  highSchool: z.string().optional(),
  graduationYear: z.string().optional(),
  isEighteen: z.enum(["yes", "no"]).optional(),
  canWorkInUS: z.enum(["yes", "no"]).optional(),
  hasDriverLicense: z.enum(["yes", "no"]).optional(),
  reference1Name: z.string().optional(),
  reference1Phone: z.string().optional(),
  reference1Relationship: z.string().optional(),
});

export default function SimpleContactPage() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<z.infer<typeof applicationSchema>>({
    resolver: zodResolver(applicationSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      address: "",
      city: "",
      state: "",
      zipCode: "",
      highSchool: "",
      graduationYear: "",
      isEighteen: undefined,
      canWorkInUS: undefined,
      hasDriverLicense: undefined,
      reference1Name: "",
      reference1Phone: "",
      reference1Relationship: "",
    },
    mode: "onChange", // Show errors immediately
  });

  console.log('Form validation state:', form.formState);

  const applicationMutation = useMutation({
    mutationFn: async (values: z.infer<typeof applicationSchema>) => {
      console.log('🚀 Starting application submission with values:', values);

      // Strip non-digit characters from phone before sending
      const phoneDigits = values.phone.replace(/\D/g, '');

      try {
        const response = await fetch("/api/applications", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            firstName: values.firstName.trim(),
            lastName: values.lastName.trim(),
            email: values.email.trim(),
            phone: phoneDigits, // Send only digits
            address: values.address?.trim() || null,
            city: values.city?.trim() || null,
            state: values.state?.trim() || null,
            zipCode: values.zipCode?.trim() || null,
            highSchool: values.highSchool?.trim() || null,
            graduationYear: values.graduationYear?.trim() || null,
            isEighteen: values.isEighteen || null,
            canWorkInUS: values.canWorkInUS || null,
            hasDriverLicense: values.hasDriverLicense || null,
            reference1Name: values.reference1Name?.trim() || null,
            reference1Phone: values.reference1Phone?.trim() || null,
            reference1Relationship: values.reference1Relationship?.trim() || null,
          }),
        });

        if (!response.ok) {
          const errorData = await response.json();
          console.error('❌ Application submission error:', errorData);
          throw new Error(errorData.message || "Failed to submit application");
        }

        const data = await response.json();
        console.log('✅ Application submitted successfully:', data);
        return data;
      } catch (error) {
        console.error('💥 Error in applicationMutation:', error);
        if (error instanceof Error) {
          throw error;
        }
        throw new Error("Failed to submit application");
      }
    },
    onSuccess: (data) => {
      console.log('🎉 Application mutation succeeded:', data);
      toast({
        title: "Success!",
        description: "Your contact info has been submitted successfully.",
      });
      form.reset();
      setIsSubmitting(false);
    },
    onError: (error: Error) => {
      console.error('❌ Application mutation failed:', error);
      toast({
        title: "Error",
        description: error.message || "Failed to submit application. Please try again.",
        variant: "destructive",
      });
      setIsSubmitting(false);
    },
  });

  async function onSubmit(values: z.infer<typeof applicationSchema>) {
    console.log('📝 Form submission started with values:', values);
    console.log('Form State:', {
      isDirty: form.formState.isDirty,
      isValid: form.formState.isValid,
      errors: form.formState.errors,
    });

    try {
      setIsSubmitting(true);
      console.log('🔄 Submitting application...');
      await applicationMutation.mutate(values);
    } catch (error) {
      console.error('💥 Form submission error in onSubmit:', error);
      setIsSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen">
      <div className="bg-gray-50 py-16">
        <div className="container mx-auto px-4 max-w-3xl">
          <Card>
            <CardHeader>
              <CardTitle>Contact Info</CardTitle>
              <CardDescription>
                Please provide your basic contact information. Fields marked with <span className="text-red-500">*</span> are required.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="firstName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>
                            First Name <span className="text-red-500">*</span>
                          </FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Your first name"
                              {...field}
                              className={form.formState.errors.firstName ? "border-red-500" : ""}
                              aria-describedby={form.formState.errors.firstName ? "firstName-error" : undefined}
                            />
                          </FormControl>
                          <FormMessage className="text-red-500" id="firstName-error" />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="lastName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>
                            Last Name <span className="text-red-500">*</span>
                          </FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Your last name"
                              {...field}
                              className={form.formState.errors.lastName ? "border-red-500" : ""}
                              aria-describedby={form.formState.errors.lastName ? "lastName-error" : undefined}
                            />
                          </FormControl>
                          <FormMessage className="text-red-500" id="lastName-error" />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>
                            Email <span className="text-red-500">*</span>
                          </FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Your email"
                              type="email"
                              {...field}
                              className={form.formState.errors.email ? "border-red-500" : ""}
                              aria-describedby={form.formState.errors.email ? "email-error" : undefined}
                            />
                          </FormControl>
                          <FormMessage className="text-red-500" id="email-error" />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>
                            Phone <span className="text-red-500">*</span>
                          </FormLabel>
                          <FormControl>
                            <Input
                              placeholder="123-456-7890"
                              type="tel"
                              {...field}
                              className={form.formState.errors.phone ? "border-red-500" : ""}
                              aria-describedby={form.formState.errors.phone ? "phone-error" : undefined}
                            />
                          </FormControl>
                          <FormMessage className="text-red-500" id="phone-error" />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="address"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Address</FormLabel>
                        <FormControl>
                          <Input placeholder="Street address" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <FormField
                      control={form.control}
                      name="city"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>City</FormLabel>
                          <FormControl>
                            <Input placeholder="City" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="state"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>State</FormLabel>
                          <FormControl>
                            <Input placeholder="NC" maxLength={2} {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="zipCode"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>ZIP Code</FormLabel>
                          <FormControl>
                            <Input placeholder="ZIP code" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="highSchool"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>High School</FormLabel>
                          <FormControl>
                            <Input placeholder="Your high school" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="graduationYear"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Graduation Year</FormLabel>
                          <FormControl>
                            <Input placeholder="YYYY" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <FormField
                      control={form.control}
                      name="isEighteen"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="flex gap-1">
                            Are you 18 or older?
                            <span className="text-gray-400 text-sm">(Optional)</span>
                          </FormLabel>
                          <Select onValueChange={field.onChange} value={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="yes">Yes</SelectItem>
                              <SelectItem value="no">No</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="canWorkInUS"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="flex gap-1">
                            Can you work in the US?
                            <span className="text-gray-400 text-sm">(Optional)</span>
                          </FormLabel>
                          <Select onValueChange={field.onChange} value={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="yes">Yes</SelectItem>
                              <SelectItem value="no">No</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="hasDriverLicense"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="flex gap-1">
                            Valid driver's license?
                            <span className="text-gray-400 text-sm">(Optional)</span>
                          </FormLabel>
                          <Select onValueChange={field.onChange} value={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="yes">Yes</SelectItem>
                              <SelectItem value="no">No</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="space-y-4">
                    <h3 className="font-semibold">Reference (Optional)</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <FormField
                        control={form.control}
                        name="reference1Name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Name</FormLabel>
                            <FormControl>
                              <Input placeholder="Reference name" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="reference1Phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Phone</FormLabel>
                            <FormControl>
                              <Input placeholder="Reference phone" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="reference1Relationship"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Relationship</FormLabel>
                            <FormControl>
                              <Input placeholder="e.g., Teacher" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>

                  <Button
                    type="submit"
                    className="w-full"
                    disabled={isSubmitting}
                    onClick={() => {
                      if (!form.formState.isValid) {
                        // Force showing all validation errors
                        Object.keys(form.formState.errors).forEach(fieldName => {
                          form.trigger(fieldName as keyof z.infer<typeof applicationSchema>);
                        });
                      }
                    }}
                  >
                    {isSubmitting ? "Submitting..." : "Submit Your Contact Info"}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}