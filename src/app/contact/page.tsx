import type { Metadata } from "next";
import { ContactPage } from "@/components/ContactPage";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Reach CyberDarkRoom — business enquiries for security services and student enquiries for Academy courses, with dedicated forms for each.",
};

export default function Page() {
  return <ContactPage />;
}
