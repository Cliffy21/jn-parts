import type { Metadata } from "next";
import Header from "../components/Header";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import WhatsAppButton from "../components/WhatsAppButton";

export const metadata: Metadata = {
  title: "Contact JN Parts & Accessories",
  description:
    "Contact JN Parts & Accessories in Nairobi for vehicle parts, accessories, styling, protection and installation services.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact JN Parts & Accessories",
    description:
      "Request a quote or visit JN Parts & Accessories on Kirinyaga Road, Nairobi.",
    url: "https://jncaraccessories.com/contact",
  },
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="pt-20">
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
