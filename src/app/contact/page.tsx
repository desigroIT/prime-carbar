import TopBar from "@/components/navigation/TopBar";
import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/navigation/Footer";
import ContactForm from "@/components/contact/ContactForm";
import ContactInfo from "@/components/contact/ContactInfo";

export default function ContactPage() {
  return (
    <>
      <TopBar />
      <Navbar />
      <main className="min-h-screen mt-0 lg:mt-[48px] pt-20 lg:pt-[80px]">
        <ContactForm />
        <ContactInfo />
      </main>
      <Footer />
    </>
  );
}
