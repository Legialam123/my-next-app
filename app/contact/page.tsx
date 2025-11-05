export const metadata = {
  title: "Contact | My Next App",
  description: "Send us a message",
};

import ContactForm from "./contact-form";

export default function ContactPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Contact</h1>
      <ContactForm />
    </div>
  );
}
