"use client";

import { useEffect, useState } from "react";

import { getContentByPage } from "@/services/contentService";

import Navbar from "@/components/website/Navbar";
import Hero from "@/components/website/Hero";
import Features from "@/components/website/Features";
import About from "@/components/website/About";
import Services from "@/components/website/Services";
import ContactCTA from "@/components/website/ContactCTA";
import Footer from "@/components/website/Footer";

export default function Home() {
  const [hero, setHero] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadHomePage();
  }, []);

  const loadHomePage = async () => {
    try {
      const data = await getContentByPage("home");

      const heroSection = data.find(
        (item: any) => item.section === "hero"
      );

      setHero(heroSection);
    } catch (error) {
      console.error("Failed to load homepage:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-4 border-blue-600 border-t-transparent"></div>
          <p className="text-lg text-gray-600">
            Loading RenewCred...
          </p>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      <Hero
        title={hero?.content?.title || ""}
        subtitle={hero?.content?.subtitle || ""}
        description={hero?.content?.description || ""}
        image={hero?.content?.image || ""}
        buttonText={hero?.content?.buttonText || "Get Started"}
      />

      <Features />

      <About />

      <Services />

      <ContactCTA />

      <Footer />
    </main>
  );
}