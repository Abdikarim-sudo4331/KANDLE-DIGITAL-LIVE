import { useMutation } from "@tanstack/react-query";
import { api } from "@shared/routes";
import type { InsertContactInquiry } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";
import { WEB3FORMS_ACCESS_KEY, CONTACT_EMAIL_SUBJECT } from "@/lib/contact-config";

const NOT_CONFIGURED_MESSAGE =
  "Our contact form is being set up. Please reach us on WhatsApp in the meantime.";

export function useContact() {
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: InsertContactInquiry) => {
      // Same validation as before
      const validated = api.contact.submit.input.parse(data);

      if (!WEB3FORMS_ACCESS_KEY || WEB3FORMS_ACCESS_KEY.startsWith("PASTE-")) {
        throw new Error(NOT_CONFIGURED_MESSAGE);
      }

      // Sent straight from the browser to Web3Forms, which emails it to you.
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: CONTACT_EMAIL_SUBJECT,
          from_name: "Kandle Digital website",
          replyto: validated.email,
          name: validated.name,
          email: validated.email,
          message: validated.message,
        }),
      });

      const result = (await res.json().catch(() => null)) as { success?: boolean; message?: string } | null;
      if (!res.ok || !result?.success) {
        throw new Error(result?.message || "Failed to send message. Please try again or reach us on WhatsApp.");
      }

      return validated;
    },
    onSuccess: () => {
      toast({
        title: "Message Sent!",
        description: "Thanks for reaching out. We'll get back to you shortly.",
        variant: "default",
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}
