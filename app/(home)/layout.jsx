import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";

export default function HomeLayout({ children }) {
  return (
    <section className="max-w-7xl mx-auto min-h-screen">
      <Navbar />
      <main>{children}</main>
      <Footer />
      <ScrollToTop />
    </section>
  );
}
