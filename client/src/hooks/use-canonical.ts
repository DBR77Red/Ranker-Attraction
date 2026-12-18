import { useEffect } from "react";
import { useLocation } from "wouter";

const SITE_URL = "https://ranker-attraction.vercel.app";

// Every route is served from the same index.html, so a static canonical would
// mark all pages as duplicates of the homepage. Set it per route instead.
export function useCanonical() {
  const [path] = useLocation();

  useEffect(() => {
    let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = document.createElement("link");
      link.rel = "canonical";
      document.head.appendChild(link);
    }
    link.href = SITE_URL + (path.replace(/\/+$/, "") || "/");
  }, [path]);
}
