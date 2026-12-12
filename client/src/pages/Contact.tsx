import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import { useContact } from "@/hooks/use-contact";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { MapPin, Mail, Phone, MessageSquare, Sparkles, ArrowRight, Send } from "lucide-react";
import logoImage from "@assets/Kandle_digital_logo_1767365587879.png";

const contactSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export default function Contact() {
  const { mutate: sendMessage, isPending } = useContact();
  
  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  const onSubmit = (data: ContactFormValues) => {
    sendMessage(data, {
      onSuccess: () => form.reset()
    });
  };

  return (
    <div className="bg-background min-h-screen">
      {/* Hero */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/5 via-transparent to-transparent" />
          <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
          <div className="absolute inset-0 dot-pattern opacity-20" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 md:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse shrink-0" />
            <span className="text-cyan-600 text-sm font-medium">Get in Touch</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-foreground mb-6"
          >
            Let's Start <span className="gradient-text">Growing</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-foreground/50 max-w-2xl mx-auto"
          >
            Ready to transform your digital presence? Get in touch for a free consultation and custom growth plan.
          </motion.p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            
            {/* Contact Info */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              {/* Brand Card */}
              <div className="relative rounded-2xl border border-border bg-white p-8 overflow-hidden shadow-sm">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent" />
                <div className="relative flex items-center gap-4 mb-6">
                  <div className="relative">
                    <div className="absolute -inset-2 bg-cyan-500/10 rounded-xl blur-lg" />
                    <img 
                      src={logoImage} 
                      alt="Kandle Digital" 
                      className="relative h-14 w-auto object-contain rounded-lg"
                    />
                  </div>
                  <div>
                    <div className="text-foreground font-bold text-xl">Kandle Digital</div>
                    <div className="text-cyan-600 text-sm">Digital Marketing Agency</div>
                  </div>
                </div>
                <p className="text-foreground/60 leading-relaxed">
                  Fill out the form and our team will get back to you within 24 hours. 
                  Or reach out to us directly via phone or WhatsApp.
                </p>
              </div>

              {/* Contact Methods */}
              <div className="space-y-4">
                <a 
                  href="https://wa.me/254748668285" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-5 rounded-xl border border-emerald-500/20 bg-emerald-500/5 hover:bg-emerald-500/10 transition-all group"
                  data-testid="link-contact-whatsapp"
                >
                  <div className="p-3 rounded-xl bg-emerald-500/20 text-emerald-600">
                    <MessageSquare className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-foreground">WhatsApp Us</h4>
                    <p className="text-foreground/50 text-sm">Fastest response - usually within 1 hour</p>
                  </div>
                  <ArrowRight className="h-5 w-5 text-emerald-600 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </a>

                <div className="flex items-center gap-4 p-5 rounded-xl border border-border bg-white shadow-sm">
                  <div className="p-3 rounded-xl bg-orange-500/10 text-orange-500">
                    <Mail className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground">Email</h4>
                    <a href="mailto:info@kandledigital.com" className="text-foreground/50 text-sm transition-colors" data-testid="link-contact-email">
                      info@kandledigital.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-5 rounded-xl border border-border bg-white shadow-sm">
                  <div className="p-3 rounded-xl bg-cyan-500/10 text-cyan-600">
                    <Phone className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground">Phone</h4>
                    <a href="tel:+254748668285" className="text-foreground/50 text-sm transition-colors" data-testid="link-contact-phone">
                      +254 748 668 285
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-5 rounded-xl border border-border bg-white shadow-sm">
                  <div className="p-3 rounded-xl bg-violet-500/10 text-violet-600">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground">Location</h4>
                    <p className="text-foreground/50 text-sm">Nairobi, Kenya</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Form */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-gradient-to-r from-cyan-500/20 to-blue-500/10 rounded-3xl blur-2xl" />
              <div className="relative rounded-2xl border border-border bg-white p-8 md:p-10 shadow-lg">
                <h3 className="text-2xl font-bold text-foreground mb-2">Send a Message</h3>
                <p className="text-foreground/50 mb-8">We'll respond within 24 hours.</p>
                
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-foreground/80">Full Name</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="John Doe" 
                              className="h-12 bg-slate-50 border-border text-foreground placeholder:text-foreground/40 focus:border-cyan-500 rounded-md"
                              data-testid="input-name"
                              {...field} 
                            />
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
                          <FormLabel className="text-foreground/80">Email Address</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="john@company.com" 
                              className="h-12 bg-slate-50 border-border text-foreground placeholder:text-foreground/40 focus:border-cyan-500 rounded-md"
                              data-testid="input-email"
                              {...field} 
                            />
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
                          <FormLabel className="text-foreground/80">How can we help?</FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="Tell us about your project and goals..." 
                              className="min-h-[150px] bg-slate-50 border-border text-foreground placeholder:text-foreground/40 focus:border-cyan-500 resize-none rounded-md"
                              data-testid="input-message"
                              {...field} 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button 
                      type="submit" 
                      className="w-full h-12 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold rounded-md shadow-lg shadow-cyan-500/25"
                      disabled={isPending}
                      data-testid="button-submit"
                    >
                      {isPending ? (
                        "Sending..."
                      ) : (
                        <>
                          Send Message
                          <Send className="ml-2 h-4 w-4" />
                        </>
                      )}
                    </Button>
                  </form>
                </Form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
