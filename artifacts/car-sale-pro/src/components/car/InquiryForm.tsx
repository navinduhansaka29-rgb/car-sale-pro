import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Loader2, CheckCircle2 } from "lucide-react";
import { useCreateInquiry } from "@workspace/api-client-react";

const inquirySchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email is required"),
  phone: z.string().optional(),
  message: z.string().min(10, "Please provide more details"),
});

type InquiryFormData = z.infer<typeof inquirySchema>;

interface InquiryFormProps {
  carId: number;
  carTitle: string;
}

export function InquiryForm({ carId, carTitle }: InquiryFormProps) {
  const [isSuccess, setIsSuccess] = useState(false);
  
  const { register, handleSubmit, formState: { errors } } = useForm<InquiryFormData>({
    resolver: zodResolver(inquirySchema)
  });

  const createInquiry = useCreateInquiry();

  const onSubmit = async (data: InquiryFormData) => {
    try {
      await createInquiry.mutateAsync({
        data: {
          carId,
          ...data
        }
      });
      setIsSuccess(true);
    } catch (error) {
      console.error("Failed to submit inquiry:", error);
    }
  };

  if (isSuccess) {
    return (
      <div className="glass-panel p-8 rounded-3xl text-center border-green-500/30">
        <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="w-8 h-8 text-green-500" />
        </div>
        <h3 className="text-2xl font-bold text-white mb-2">Request Received</h3>
        <p className="text-muted-foreground">
          Thank you for your interest in the {carTitle}. One of our specialists will contact you shortly.
        </p>
        <button 
          onClick={() => setIsSuccess(false)}
          className="mt-8 text-sm text-primary hover:underline"
        >
          Submit another inquiry
        </button>
      </div>
    );
  }

  return (
    <div className="glass-panel p-6 md:p-8 rounded-3xl relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
      
      <h3 className="text-2xl font-display font-bold text-white mb-2 relative z-10">Interested?</h3>
      <p className="text-muted-foreground mb-8 relative z-10">Contact us to schedule a test drive or request more information about this vehicle.</p>
      
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 relative z-10">
        <div>
          <input 
            {...register("name")}
            placeholder="Full Name *"
            className="w-full px-4 py-3.5 rounded-xl bg-background border border-white/10 text-white placeholder:text-white/30 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
          />
          {errors.name && <p className="text-red-400 text-xs mt-1 ml-1">{errors.name.message}</p>}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <input 
              {...register("email")}
              placeholder="Email Address *"
              className="w-full px-4 py-3.5 rounded-xl bg-background border border-white/10 text-white placeholder:text-white/30 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
            />
            {errors.email && <p className="text-red-400 text-xs mt-1 ml-1">{errors.email.message}</p>}
          </div>
          <div>
            <input 
              {...register("phone")}
              placeholder="Phone Number"
              className="w-full px-4 py-3.5 rounded-xl bg-background border border-white/10 text-white placeholder:text-white/30 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
            />
          </div>
        </div>

        <div>
          <textarea 
            {...register("message")}
            placeholder="I'm interested in this vehicle..."
            rows={4}
            className="w-full px-4 py-3.5 rounded-xl bg-background border border-white/10 text-white placeholder:text-white/30 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all resize-none"
          />
          {errors.message && <p className="text-red-400 text-xs mt-1 ml-1">{errors.message.message}</p>}
        </div>

        <button 
          type="submit" 
          disabled={createInquiry.isPending}
          className="w-full py-4 rounded-xl bg-gradient-to-r from-primary to-rose-600 text-white font-bold text-lg hover:shadow-[0_0_20px_rgba(225,29,72,0.4)] transition-all disabled:opacity-70 flex items-center justify-center gap-2"
        >
          {createInquiry.isPending ? (
            <><Loader2 className="w-5 h-5 animate-spin" /> Submitting...</>
          ) : (
            "Request Information"
          )}
        </button>
      </form>
    </div>
  );
}
