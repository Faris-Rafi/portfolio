import AppBackground from "@/layouts/app-background";
import NavigationBar from "@/components/navigation-bar";
import Hero from "@/components/hero";
import About from "@/components/about";
import Projects from "@/components/projects";
import Contact from "@/components/contact";
import Footer from "@/components/footer";
import { Toaster } from "@/components/ui/sonner";
import Experience from "@/components/experience";
import { setRequestLocale } from "next-intl/server";
import { useLocale } from "next-intl";

export default function LocaleHome() {
  const locale = useLocale();
  setRequestLocale(locale);

  return (
    <AppBackground position="top">
      <NavigationBar />
      <Hero />
      <main>
        <About />
        <Projects />
        <Experience />
        <AppBackground position="bottom">
          <Contact />
          <Footer />
        </AppBackground>
      </main>
      <Toaster />
    </AppBackground>
  );
}
