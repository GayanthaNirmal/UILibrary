import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Gallery from "./components/Gallery";
import Footer from "./components/Footer";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Donate from "./pages/Donate";

/** Tiny hash router: "#/about" → about page, "#/contact" → contact page, anything else → home. */
function useHashRoute(): string {
  const [hash, setHash] = useState(window.location.hash);
  useEffect(() => {
    const onHash = () => setHash(window.location.hash);
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  return hash;
}

export default function App() {
  const hash = useHashRoute();
  const route = hash.startsWith("#/") ? hash.slice(2) : "";

  // Reset scroll on page change; still honor in-page anchors like #library
  useEffect(() => {
    if (hash === "#library") {
      requestAnimationFrame(() =>
        document.getElementById("library")?.scrollIntoView()
      );
    } else {
      window.scrollTo(0, 0);
    }
  }, [hash]);

  return (
    <main className="bg-black">
      <Navbar />
      {route === "about" ? (
        <About />
      ) : route === "contact" ? (
        <Contact />
      ) : route === "donate" ? (
        <Donate />
      ) : (
        <>
          <Hero />
          <Gallery />
        </>
      )}
      <Footer />
    </main>
  );
}
