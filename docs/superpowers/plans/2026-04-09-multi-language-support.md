# Multi-Language Support Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add Portuguese (PT), German (DE), and Spanish (ES) translations to the app while keeping Visual Playbook in English, with browser language detection and localStorage persistence.

**Architecture:** Use i18next + react-i18next for client-side UI translations. Database schema expanded with `description_pt`, `description_de`, `description_es` columns. Language selection stored in localStorage, defaults to browser language or English. Language switcher dropdown added to Navigation with flags.

**Tech Stack:** i18next, react-i18next, Drizzle ORM (migrations), JSON translation files

---

## File Structure

**Frontend:**
- `client/src/lib/i18n.ts` — i18next configuration with browser language detection
- `client/src/locales/en/common.json` — English UI translations (navigation, shared UI)
- `client/src/locales/en/attractions.json` — English attractions page translations
- `client/src/locales/en/vote.json` — English voting page translations
- `client/src/locales/en/leaderboard.json` — English leaderboard page translations
- `client/src/locales/pt/common.json` — Portuguese translations
- `client/src/locales/pt/attractions.json` — Portuguese translations
- `client/src/locales/pt/vote.json` — Portuguese translations
- `client/src/locales/pt/leaderboard.json` — Portuguese translations
- `client/src/locales/de/` — German translations (4 files)
- `client/src/locales/es/` — Spanish translations (4 files)
- `client/src/components/LanguageSwitcher.tsx` — Language dropdown component (new)
- `client/src/App.tsx` — Update to wrap with i18next provider
- `client/src/components/Navigation.tsx` — Add language switcher
- `client/src/pages/Attractions.tsx` — Use translations + select descriptions by language
- `client/src/pages/Vote.tsx` — Use translations
- `client/src/pages/Leaderboard.tsx` — Use translations

**Backend:**
- `shared/schema.ts` — Add description_pt, description_de, description_es columns
- `server/seed-data.ts` — Add translated descriptions
- Migration file (auto-generated) — Add new columns to attractions table

---

## Task 1: Install i18next Dependencies

**Files:**
- Modify: `package.json`

- [ ] **Step 1: Add i18next packages**

```bash
npm install i18next react-i18next
```

Expected: Both packages added to dependencies in package.json

---

## Task 2: Create i18n Configuration

**Files:**
- Create: `client/src/lib/i18n.ts`

- [ ] **Step 1: Write i18n config file**

```typescript
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import commonEN from '../locales/en/common.json';
import attractionsEN from '../locales/en/attractions.json';
import voteEN from '../locales/en/vote.json';
import leaderboardEN from '../locales/en/leaderboard.json';

import commonPT from '../locales/pt/common.json';
import attractionsPT from '../locales/pt/attractions.json';
import votePT from '../locales/pt/vote.json';
import leaderboardPT from '../locales/pt/leaderboard.json';

import commonDE from '../locales/de/common.json';
import attractionsDE from '../locales/de/attractions.json';
import voteDE from '../locales/de/vote.json';
import leaderboardDE from '../locales/de/leaderboard.json';

import commonES from '../locales/es/common.json';
import attractionsES from '../locales/es/attractions.json';
import voteES from '../locales/es/vote.json';
import leaderboardES from '../locales/es/leaderboard.json';

const detectLanguage = () => {
  const stored = localStorage.getItem('language');
  if (stored && ['en', 'pt', 'de', 'es'].includes(stored)) return stored;
  
  const browser = navigator.language.split('-')[0];
  if (['en', 'pt', 'de', 'es'].includes(browser)) return browser;
  
  return 'en';
};

i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: { common: commonEN, attractions: attractionsEN, vote: voteEN, leaderboard: leaderboardEN },
      pt: { common: commonPT, attractions: attractionsPT, vote: votePT, leaderboard: leaderboardPT },
      de: { common: commonDE, attractions: attractionsDE, vote: voteDE, leaderboard: leaderboardDE },
      es: { common: commonES, attractions: attractionsES, vote: voteES, leaderboard: leaderboardES },
    },
    lng: detectLanguage(),
    fallbackLng: 'en',
    defaultNS: 'common',
    interpolation: {
      escapeValue: false,
    },
    ns: ['common', 'attractions', 'vote', 'leaderboard'],
  });

export default i18n;
```

- [ ] **Step 2: Install language detector package** (optional but useful)

```bash
npm install i18next-browser-languagedetector
```

Expected: Package added to dependencies

---

## Task 3: Create English Translation Files

**Files:**
- Create: `client/src/locales/en/common.json`
- Create: `client/src/locales/en/attractions.json`
- Create: `client/src/locales/en/vote.json`
- Create: `client/src/locales/en/leaderboard.json`

- [ ] **Step 1: Create common.json (navigation + shared UI)**

```json
{
  "nav": {
    "vote": "Vote",
    "explore": "Explore",
    "leaderboard": "Leaderboard",
    "playbook": "Playbook"
  },
  "language": "Language"
}
```

- [ ] **Step 2: Create attractions.json**

```json
{
  "title": "Explore",
  "titleHighlight": "Wonders",
  "description": "Discover all the world's most breathtaking attractions. Browse the complete collection that powers the rankings.",
  "madeBy": "Made by DBR77Red",
  "searchPlaceholder": "Search wonders...",
  "noResults": "No attractions found"
}
```

- [ ] **Step 3: Create vote.json**

```json
{
  "title": "Vote",
  "subtitle": "Which wonder impresses you more?",
  "skip": "Skip",
  "recentMatches": "Recent Matches",
  "votersCount": "{{count}} voters"
}
```

- [ ] **Step 4: Create leaderboard.json**

```json
{
  "title": "Global",
  "titleHighlight": "Rankings",
  "description": "The definitive tier list of world wonders, determined entirely by your head-to-head votes using the ELO rating system.",
  "madeBy": "Made by DBR77Red",
  "searchPlaceholder": "Search wonders...",
  "score": "Score",
  "matches": "Matches",
  "noResults": "No attractions found"
}
```

---

## Task 4: Create Portuguese Translation Files

**Files:**
- Create: `client/src/locales/pt/common.json`
- Create: `client/src/locales/pt/attractions.json`
- Create: `client/src/locales/pt/vote.json`
- Create: `client/src/locales/pt/leaderboard.json`

- [ ] **Step 1: Create common.json (Portuguese)**

```json
{
  "nav": {
    "vote": "Votar",
    "explore": "Explorar",
    "leaderboard": "Ranking",
    "playbook": "Guia"
  },
  "language": "Idioma"
}
```

- [ ] **Step 2: Create attractions.json (Portuguese)**

```json
{
  "title": "Explorar",
  "titleHighlight": "Maravilhas",
  "description": "Descubra todas as atrações mais impressionantes do mundo. Navegue pela coleção completa que alimenta os rankings.",
  "madeBy": "Feito por DBR77Red",
  "searchPlaceholder": "Pesquisar maravilhas...",
  "noResults": "Nenhuma atração encontrada"
}
```

- [ ] **Step 3: Create vote.json (Portuguese)**

```json
{
  "title": "Votar",
  "subtitle": "Qual maravilha te impressiona mais?",
  "skip": "Pular",
  "recentMatches": "Votos Recentes",
  "votersCount": "{{count}} eleitores"
}
```

- [ ] **Step 4: Create leaderboard.json (Portuguese)**

```json
{
  "title": "Rankings",
  "titleHighlight": "Globais",
  "description": "A lista definitiva das maravilhas do mundo, determinada inteiramente pelos seus votos um-contra-um usando o sistema de classificação ELO.",
  "madeBy": "Feito por DBR77Red",
  "searchPlaceholder": "Pesquisar maravilhas...",
  "score": "Pontuação",
  "matches": "Partidas",
  "noResults": "Nenhuma atração encontrada"
}
```

---

## Task 5: Create German Translation Files

**Files:**
- Create: `client/src/locales/de/common.json`
- Create: `client/src/locales/de/attractions.json`
- Create: `client/src/locales/de/vote.json`
- Create: `client/src/locales/de/leaderboard.json`

- [ ] **Step 1: Create common.json (German)**

```json
{
  "nav": {
    "vote": "Abstimmung",
    "explore": "Erkunden",
    "leaderboard": "Bestenliste",
    "playbook": "Leitfaden"
  },
  "language": "Sprache"
}
```

- [ ] **Step 2: Create attractions.json (German)**

```json
{
  "title": "Erkunden",
  "titleHighlight": "Wunder",
  "description": "Entdecken Sie alle atemberaubendsten Attraktionen der Welt. Durchsuchen Sie die komplette Sammlung, die die Rankings antreibt.",
  "madeBy": "Gemacht von DBR77Red",
  "searchPlaceholder": "Wunder durchsuchen...",
  "noResults": "Keine Attraktionen gefunden"
}
```

- [ ] **Step 3: Create vote.json (German)**

```json
{
  "title": "Abstimmung",
  "subtitle": "Welches Wunder beeindruckt dich mehr?",
  "skip": "Überspringen",
  "recentMatches": "Neueste Abstimmungen",
  "votersCount": "{{count}} Wähler"
}
```

- [ ] **Step 4: Create leaderboard.json (German)**

```json
{
  "title": "Globale",
  "titleHighlight": "Rankings",
  "description": "Die endgültige Rangliste der Weltwunder, die ausschließlich durch Ihre direkten Abstimmungen mithilfe des ELO-Ratingsystems bestimmt wird.",
  "madeBy": "Gemacht von DBR77Red",
  "searchPlaceholder": "Wunder durchsuchen...",
  "score": "Punktzahl",
  "matches": "Matches",
  "noResults": "Keine Attraktionen gefunden"
}
```

---

## Task 6: Create Spanish Translation Files

**Files:**
- Create: `client/src/locales/es/common.json`
- Create: `client/src/locales/es/attractions.json`
- Create: `client/src/locales/es/vote.json`
- Create: `client/src/locales/es/leaderboard.json`

- [ ] **Step 1: Create common.json (Spanish)**

```json
{
  "nav": {
    "vote": "Votar",
    "explore": "Explorar",
    "leaderboard": "Ranking",
    "playbook": "Guía"
  },
  "language": "Idioma"
}
```

- [ ] **Step 2: Create attractions.json (Spanish)**

```json
{
  "title": "Explorar",
  "titleHighlight": "Maravillas",
  "description": "Descubre todas las atracciones más impresionantes del mundo. Explora la colección completa que alimenta los rankings.",
  "madeBy": "Hecho por DBR77Red",
  "searchPlaceholder": "Buscar maravillas...",
  "noResults": "No se encontraron atracciones"
}
```

- [ ] **Step 3: Create vote.json (Spanish)**

```json
{
  "title": "Votar",
  "subtitle": "¿Qué maravilla te impresiona más?",
  "skip": "Omitir",
  "recentMatches": "Votos Recientes",
  "votersCount": "{{count}} votantes"
}
```

- [ ] **Step 4: Create leaderboard.json (Spanish)**

```json
{
  "title": "Rankings",
  "titleHighlight": "Globales",
  "description": "La lista definitiva de las maravillas del mundo, determinada completamente por sus votos cabeza a cabeza utilizando el sistema de clasificación ELO.",
  "madeBy": "Hecho por DBR77Red",
  "searchPlaceholder": "Buscar maravillas...",
  "score": "Puntuación",
  "matches": "Enfrentamientos",
  "noResults": "No se encontraron atracciones"
}
```

---

## Task 7: Create Language Switcher Component

**Files:**
- Create: `client/src/components/LanguageSwitcher.tsx`

- [ ] **Step 1: Write language switcher component**

```typescript
import { useTranslation } from 'react-i18next';
import { Globe } from 'lucide-react';
import { useState } from 'react';

const languages = [
  { code: 'en', label: 'English', flag: '🇬🇧' },
  { code: 'pt', label: 'Português', flag: '🇵🇹' },
  { code: 'de', label: 'Deutsch', flag: '🇩🇪' },
  { code: 'es', label: 'Español', flag: '🇪🇸' },
];

export function LanguageSwitcher() {
  const { i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);

  const handleLanguageChange = (code: string) => {
    i18n.changeLanguage(code);
    localStorage.setItem('language', code);
    setIsOpen(false);
  };

  const currentLang = languages.find(l => l.code === i18n.language) || languages[0];

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 rounded-full text-white/60 hover:text-white hover:bg-white/5 transition-colors"
      >
        <Globe className="w-4 h-4" />
        <span className="text-sm">{currentLang.flag}</span>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-black/90 border border-white/10 rounded-2xl shadow-xl z-50">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => handleLanguageChange(lang.code)}
              className={`w-full text-left px-4 py-3 text-sm transition-colors flex items-center gap-2 ${
                i18n.language === lang.code
                  ? 'bg-primary/20 text-white'
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              <span>{lang.flag}</span>
              <span>{lang.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
```

---

## Task 8: Update App.tsx to Include i18n Provider

**Files:**
- Modify: `client/src/App.tsx`

- [ ] **Step 1: Import i18n and update App**

```typescript
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Layout } from "./components/Layout";
import Vote from "./pages/Vote";
import Leaderboard from "./pages/Leaderboard";
import Attractions from "./pages/Attractions";
import VisualPlaybook from "./pages/VisualPlaybook";
import NotFound from "@/pages/not-found";
import i18n from "./lib/i18n";
import { I18nextProvider } from "react-i18next";

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Vote} />
        <Route path="/leaderboard" component={Leaderboard} />
        <Route path="/attractions" component={Attractions} />
        <Route path="/visualplaybook" component={VisualPlaybook} />
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <I18nextProvider i18n={i18n}>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </QueryClientProvider>
    </I18nextProvider>
  );
}

export default App;
```

---

## Task 9: Update Navigation Component

**Files:**
- Modify: `client/src/components/Navigation.tsx`

- [ ] **Step 1: Add language switcher to Navigation**

```typescript
import { Link, useLocation } from "wouter";
import { Globe, Trophy, Swords, Sparkles, Compass } from "lucide-react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function Navigation() {
  const [location] = useLocation();
  const { t } = useTranslation("common");

  const links = [
    { href: "/", label: t("nav.vote"), icon: Swords },
    { href: "/attractions", label: t("nav.explore"), icon: Compass },
    { href: "/leaderboard", label: t("nav.leaderboard"), icon: Trophy },
    { href: "/visualplaybook", label: t("nav.playbook"), icon: Sparkles },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full backdrop-blur-2xl bg-background/60 border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-20">
          <div className="flex-shrink-0 flex items-center gap-2 sm:gap-3">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-lg shadow-primary/20">
              <Globe className="w-4 h-4 sm:w-6 sm:h-6 text-white" />
            </div>
            <span className="font-display font-black text-lg sm:text-2xl tracking-tight text-white">
              Wonders<span className="text-gradient">Rank</span>
            </span>
          </div>

          <div className="flex items-center gap-1 sm:gap-6">
            {links.map((link) => {
              const isActive = location === link.href;
              const Icon = link.icon;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`
                    relative px-3 py-2 sm:px-4 sm:py-2 rounded-full font-medium text-sm sm:text-base flex items-center gap-2
                    transition-colors duration-300
                    ${isActive ? "text-white" : "text-white/60 hover:text-white hover:bg-white/5"}
                  `}
                >
                  <Icon className={`w-5 h-5 sm:w-4 sm:h-4 ${isActive ? "text-primary" : ""}`} />
                  <span className="hidden sm:inline">{link.label}</span>
                  {isActive && (
                    <motion.div
                      layoutId="nav-indicator"
                      className="absolute inset-0 rounded-full bg-white/10 border border-white/20"
                      initial={false}
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
            <LanguageSwitcher />
          </div>
        </div>
      </div>
    </nav>
  );
}
```

---

## Task 10: Update Attractions Component

**Files:**
- Modify: `client/src/pages/Attractions.tsx`

- [ ] **Step 1: Add translations and language-aware descriptions**

```typescript
import { useAttractions } from "@/hooks/use-attractions";
import { motion } from "framer-motion";
import { MapPin, Users, Search, Trophy, ExternalLink } from "lucide-react";
import { useState } from "react";
import { cleanDescription } from "@/utils/text-cleaner";
import { useTranslation } from "react-i18next";

export default function Attractions() {
  const { data: attractions, isLoading } = useAttractions();
  const { t, i18n } = useTranslation("attractions");
  const [search, setSearch] = useState("");

  const getDescriptionForLanguage = (attraction: any) => {
    const lang = i18n.language;
    const descriptionKey = `description_${lang}`;
    return attraction[descriptionKey] || attraction.description;
  };

  const sortedAttractions = [...(attractions || [])]
    .sort((a, b) => b.eloScore - a.eloScore)
    .filter(
      (a) =>
        !search ||
        a.name.toLowerCase().includes(search.toLowerCase()) ||
        a.location.toLowerCase().includes(search.toLowerCase())
    );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
      {/* Header */}
      <div className="mb-6 md:mb-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex flex-wrap items-center justify-center p-3 rounded-2xl bg-white/5 border border-white/10 mb-4 md:mb-6 gap-2"
        >
          <Trophy className="w-6 h-6 md:w-8 md:h-8 text-secondary" />
          <h1 className="text-2xl sm:text-3xl md:text-5xl font-display font-black text-white">
            {t("title")} <span className="text-gradient">{t("titleHighlight")}</span>
          </h1>
        </motion.div>
        <p className="text-sm sm:text-lg text-white/60 max-w-2xl mx-auto">
          {t("description")}
        </p>
        <p className="text-xs sm:text-sm text-white/40 mt-2">{t("madeBy")}</p>
      </div>

      {/* Search */}
      <div className="mb-8 glass-panel p-4 rounded-3xl">
        <div className="relative w-full sm:max-w-md mx-auto">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
          <input
            type="text"
            placeholder={t("searchPlaceholder")}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-black/20 border border-white/10 rounded-full py-3 pl-12 pr-6 text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
          />
        </div>
      </div>

      {/* Attractions Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {isLoading ? (
          [1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="animate-pulse bg-white/5 h-96 rounded-3xl" />
          ))
        ) : sortedAttractions.length === 0 ? (
          <div className="col-span-full text-center py-20 bg-white/5 rounded-3xl border border-white/10">
            <Trophy className="w-16 h-16 text-white/20 mx-auto mb-4" />
            <h3 className="text-2xl font-display text-white/60">{t("noResults")}</h3>
          </div>
        ) : (
          sortedAttractions.map((attraction, index) => (
            <motion.div
              key={attraction.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="group relative overflow-hidden rounded-3xl glass-panel border border-white/10 hover:border-primary/50 transition-all duration-300"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/60 z-10" />
              <img
                src={attraction.imageUrl}
                alt={attraction.name}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="relative z-20 p-6 h-full flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-display font-black text-white mb-1">
                      {attraction.name}
                    </h3>
                    <div className="flex items-center gap-1 text-sm text-white/70">
                      <MapPin className="w-4 h-4" />
                      {attraction.location}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs font-medium text-white/50">ELO SCORE</div>
                    <div className="text-2xl font-black text-gradient">{attraction.eloScore}</div>
                  </div>
                </div>

                <div>
                  <p className="text-sm text-white/80 mb-4 line-clamp-3">
                    {cleanDescription(getDescriptionForLanguage(attraction))}
                  </p>
                  <div className="flex items-center gap-4 text-xs text-white/50">
                    <div className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      {attraction.visitorCount}
                    </div>
                    <div className="flex items-center gap-1">
                      <Trophy className="w-4 h-4" />
                      {attraction.matchesPlayed} matches
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
}
```

---

## Task 11: Update Vote Component

**Files:**
- Modify: `client/src/pages/Vote.tsx`

- [ ] **Step 1: Add translations to Vote page**

```typescript
import { useMatchup } from "@/hooks/use-attractions";
import { useVote } from "@/hooks/use-votes";
import { RecentMatches } from "@/components/RecentMatches";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Users, Loader2, SkipForward } from "lucide-react";
import confetti from "canvas-confetti";
import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { api } from "@shared/routes";
import { useTranslation } from "react-i18next";

export default function Vote() {
  const { data: matchup, isLoading, isError } = useMatchup();
  const voteMutation = useVote();
  const queryClient = useQueryClient();
  const { t, i18n } = useTranslation("vote");
  const [clickedId, setClickedId] = useState<number | null>(null);

  const getDescriptionForLanguage = (attraction: any) => {
    const lang = i18n.language;
    const descriptionKey = `description_${lang}`;
    return attraction[descriptionKey] || attraction.description;
  };

  const handleSkip = () => {
    if (voteMutation.isPending) return;
    queryClient.invalidateQueries({ queryKey: [api.attractions.matchup.path] });
  };

  const handleVote = (winnerId: number, loserId: number, e: React.MouseEvent) => {
    if (voteMutation.isPending) return;
    
    const rect = (e.target as HTMLElement).getBoundingClientRect();
    const x = (rect.left + rect.width / 2) / window.innerWidth;
    const y = (rect.top + rect.height / 2) / window.innerHeight;
    
    confetti({
      particleCount: 60,
      spread: 70,
      origin: { x, y },
      colors: ['#ff00ff', '#00ffff', '#ffff00']
    });

    setClickedId(winnerId);
    voteMutation.mutate({ winnerId, loserId });
  };

  const matchupKey = matchup ? `${matchup[0].id}-${matchup[1].id}` : 'loading';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        
        {/* Main Voting Arena */}
        <div className="lg:col-span-8 flex flex-col items-center">
          {/* Header */}
          <div className="text-center mb-12 w-full">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-black text-white mb-4">
              {t("title")}
            </h1>
            <p className="text-white/60 text-lg">{t("subtitle")}</p>
          </div>

          {/* Voting Cards */}
          <div className="w-full">
            {isLoading ? (
              <div className="flex items-center justify-center h-96">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
              </div>
            ) : isError || !matchup || matchup.length < 2 ? (
              <div className="text-center py-20 bg-white/5 rounded-3xl border border-white/10">
                <p className="text-white/60">Unable to load matchup</p>
              </div>
            ) : (
              <AnimatePresence mode="wait" key={matchupKey}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {matchup.map((attraction, idx) => (
                    <motion.button
                      key={`${matchupKey}-${idx}`}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      onClick={(e) => handleVote(attraction.id, matchup[1 - idx].id, e)}
                      disabled={voteMutation.isPending}
                      className="group relative overflow-hidden rounded-3xl h-96 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/80 z-10 group-hover:to-black/70 transition-colors" />
                      <img
                        src={attraction.imageUrl}
                        alt={attraction.name}
                        className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      
                      <div className="absolute inset-0 z-20 p-6 flex flex-col justify-between">
                        <div className="flex justify-between items-start">
                          <div className="text-left">
                            <h2 className="text-2xl sm:text-3xl font-display font-black text-white mb-2">
                              {attraction.name}
                            </h2>
                            <div className="flex items-center gap-1 text-sm text-white/70">
                              <MapPin className="w-4 h-4" />
                              {attraction.location}
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-xs font-medium text-white/50">SCORE</div>
                            <div className="text-xl font-black text-gradient">{attraction.eloScore}</div>
                          </div>
                        </div>

                        <div>
                          <p className="text-sm text-white/80 mb-4">
                            {getDescriptionForLanguage(attraction)}
                          </p>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4 text-xs text-white/50">
                              <div className="flex items-center gap-1">
                                <Users className="w-4 h-4" />
                                {attraction.visitorCount}
                              </div>
                            </div>
                            <div className="px-4 py-2 rounded-full bg-primary/20 border border-primary/50 text-primary text-sm font-medium group-hover:bg-primary/30 transition-colors">
                              Vote
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.button>
                  ))}
                </div>
              </AnimatePresence>
            )}
          </div>

          {/* Skip Button */}
          {!isLoading && matchup && (
            <button
              onClick={handleSkip}
              disabled={voteMutation.isPending}
              className="mt-8 flex items-center gap-2 px-6 py-3 rounded-full border border-white/20 text-white/60 hover:text-white hover:bg-white/5 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <SkipForward className="w-4 h-4" />
              {t("skip")}
            </button>
          )}
        </div>

        {/* Recent Matches Sidebar */}
        <div className="lg:col-span-4">
          <RecentMatches />
        </div>
      </div>
    </div>
  );
}
```

---

## Task 12: Update Leaderboard Component

**Files:**
- Modify: `client/src/pages/Leaderboard.tsx`

- [ ] **Step 1: Add translations to Leaderboard page**

```typescript
import { useAttractions } from "@/hooks/use-attractions";
import { motion } from "framer-motion";
import { Trophy, TrendingUp, Search, Swords, MapPin } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";

export default function Leaderboard() {
  const { data: attractions, isLoading } = useAttractions();
  const { t, i18n } = useTranslation("leaderboard");
  const [search, setSearch] = useState("");

  const getDescriptionForLanguage = (attraction: any) => {
    const lang = i18n.language;
    const descriptionKey = `description_${lang}`;
    return attraction[descriptionKey] || attraction.description;
  };

  const sortedAttractions = [...(attractions || [])]
    .sort((a, b) => b.eloScore - a.eloScore)
    .filter(a => a.name.toLowerCase().includes(search.toLowerCase()) || a.location.toLowerCase().includes(search.toLowerCase()));

  const getMedalStyle = (index: number) => {
    switch (index) {
      case 0: return { color: "text-gradient-gold", bg: "bg-[#ffd700]/10", border: "border-[#ffd700]/30" };
      case 1: return { color: "text-gradient-silver", bg: "bg-[#e0e0e0]/10", border: "border-[#e0e0e0]/30" };
      case 2: return { color: "text-gradient-bronze", bg: "bg-[#cd7f32]/10", border: "border-[#cd7f32]/30" };
      default: return { color: "text-white/40", bg: "bg-white/5", border: "border-white/5" };
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
      {/* Header */}
      <div className="mb-6 md:mb-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex flex-wrap items-center justify-center p-3 rounded-2xl bg-white/5 border border-white/10 mb-4 md:mb-6 gap-2"
        >
          <Trophy className="w-6 h-6 md:w-8 md:h-8 text-accent" />
          <h1 className="text-2xl sm:text-3xl md:text-5xl font-display font-black text-white">
            {t("title")} <span className="text-gradient">{t("titleHighlight")}</span>
          </h1>
        </motion.div>
        <p className="text-sm sm:text-lg text-white/60 max-w-2xl mx-auto">
          {t("description")}
        </p>
        <p className="text-xs sm:text-sm text-white/40 mt-2">{t("madeBy")}</p>
      </div>

      {/* Controls */}
      <div className="mb-8 flex flex-col sm:flex-row gap-4 justify-between items-center glass-panel p-4 rounded-3xl">
        <div className="relative w-full sm:max-w-xs">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
          <input 
            type="text" 
            placeholder={t("searchPlaceholder")}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-black/20 border border-white/10 rounded-full py-3 pl-12 pr-6 text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
          />
        </div>
        <div className="flex gap-4 text-sm font-medium text-white/50 px-4">
          <span className="flex items-center gap-2"><TrendingUp className="w-4 h-4" /> {t("score")}</span>
          <span className="flex items-center gap-2"><Swords className="w-4 h-4" /> {t("matches")}</span>
        </div>
      </div>

      {/* Leaderboard List */}
      <div className="space-y-4">
        {isLoading ? (
          [1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="animate-pulse bg-white/5 h-32 rounded-3xl" />
          ))
        ) : sortedAttractions.length === 0 ? (
          <div className="text-center py-20 bg-white/5 rounded-3xl border border-white/10">
            <Trophy className="w-16 h-16 text-white/20 mx-auto mb-4" />
            <h3 className="text-2xl font-display text-white/60">{t("noResults")}</h3>
          </div>
        ) : (
          sortedAttractions.map((attraction, index) => {
            const style = getMedalStyle(index);
            const isTop3 = index < 3;

            return (
              <motion.div
                key={attraction.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className={`group relative overflow-hidden rounded-3xl border ${style.border} ${style.bg} p-6 transition-all hover:border-primary/50 hover:bg-white/10`}
              >
                <div className="flex items-center gap-6">
                  <div className={`flex-shrink-0 w-16 h-16 rounded-2xl ${style.bg} border ${style.border} flex items-center justify-center`}>
                    <span className={`text-3xl font-display font-black ${style.color}`}>
                      {isTop3 ? ["🥇", "🥈", "🥉"][index] : index + 1}
                    </span>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4 flex-wrap">
                      <div>
                        <h3 className="text-xl font-display font-black text-white mb-1">
                          {attraction.name}
                        </h3>
                        <div className="flex items-center gap-4 text-sm text-white/60 mb-2">
                          <span className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" />
                            {attraction.location}
                          </span>
                        </div>
                        <p className="text-sm text-white/70 line-clamp-2">
                          {getDescriptionForLanguage(attraction)}
                        </p>
                      </div>

                      <div className="text-right flex-shrink-0">
                        <div className="text-xs font-medium text-white/50 mb-1">ELO SCORE</div>
                        <div className="text-3xl font-black text-gradient mb-3">{attraction.eloScore}</div>
                        <div className="text-xs text-white/40">{attraction.matchesPlayed} matches</div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })
        )}
      </div>
    </div>
  );
}
```

---

## Task 13: Update Database Schema

**Files:**
- Modify: `shared/schema.ts`

- [ ] **Step 1: Add translated description columns**

```typescript
import { pgTable, text, serial, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const attractions = pgTable("attractions", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  location: text("location").notNull(),
  imageUrl: text("image_url").notNull(),
  description: text("description").notNull(),
  description_pt: text("description_pt"),
  description_de: text("description_de"),
  description_es: text("description_es"),
  visitorCount: text("visitor_count").notNull(),
  eloScore: integer("elo_score").notNull().default(1200),
  matchesPlayed: integer("matches_played").notNull().default(0),
});

export const matches = pgTable("matches", {
  id: serial("id").primaryKey(),
  winnerId: integer("winner_id").notNull(),
  loserId: integer("loser_id").notNull(),
  timestamp: timestamp("timestamp").defaultNow(),
});

export const insertAttractionSchema = createInsertSchema(attractions).omit({ id: true });
export const insertMatchSchema = createInsertSchema(matches).omit({ id: true, timestamp: true });

export type Attraction = typeof attractions.$inferSelect;
export type InsertAttraction = z.infer<typeof insertAttractionSchema>;

export type Match = typeof matches.$inferSelect;
export type InsertMatch = z.infer<typeof insertMatchSchema>;
```

---

## Task 14: Create Database Migration

**Files:**
- Run migration via `npm run db:push`

- [ ] **Step 1: Apply Drizzle migration**

```bash
npm run db:push
```

Expected: Migration applies successfully, adding `description_pt`, `description_de`, `description_es` columns to attractions table.

---

## Task 15: Update Seed Data with Translations

**Files:**
- Modify: `server/seed-data.ts`

- [ ] **Step 1: Add translated descriptions to seed data**

Replace the existing seedAttractions with full translations. For example:

```typescript
import type { InsertAttraction } from "../shared/schema";

export const seedAttractions: InsertAttraction[] = [
  {
    name: "Grand Palace",
    location: "Bangkok, Thailand",
    imageUrl: "https://www.touropia.com/gfx/b/2025/05/Grand_Palace.jpg",
    description: "Official residence of Thai monarchs featuring dazzling gold spires and ornate architecture.",
    description_pt: "Residência oficial dos monarcas tailandeses com torres douradas deslumbrantes e arquitetura ornada.",
    description_de: "Offizieller Palast der Thai-Monarchen mit glitzernden Goldtürmen und kunstvoll gestalteter Architektur.",
    description_es: "Residencia oficial de los monarcas tailandeses con torres doradas deslumbrantes y arquitectura ornamentada.",
    visitorCount: "1.0 million",
    eloScore: 1200,
    matchesPlayed: 0,
  },
  {
    name: "Petra",
    location: "Ma'an, Jordan",
    imageUrl: "https://www.touropia.com/gfx/b/2025/05/Petra.jpg",
    description: "Ancient city carved into rose-red sandstone cliffs, showcasing Nabataean architecture.",
    description_pt: "Cidade antiga esculpida em falésias de arenito rosa, mostrando arquitetura nabateia.",
    description_de: "Alte Stadt in rosaroten Sandsteinklippen gemeißelt, zeigt nabatäische Architektur.",
    description_es: "Ciudad antigua tallada en acantilados de arenisca rosa claro, mostrando arquitectura nabatea.",
    visitorCount: "1.1 million",
    eloScore: 1200,
    matchesPlayed: 0,
  },
  // ... continue for all attractions with PT, DE, ES translations
];
```

**For the full list of attractions, provide translations for all 25 seed attractions.**

---

## Task 16: Manual Testing

- [ ] **Step 1: Start dev server**

```bash
npm run dev
```

- [ ] **Step 2: Test language switching**

Visit http://localhost:5000, click language switcher, select each language (PT, DE, ES). Verify:
- Navigation labels change
- Page headings change
- Search placeholders change
- All UI text translates

- [ ] **Step 3: Test browser language detection**

Open DevTools, change browser language in settings, reload page. Verify app loads in detected language.

- [ ] **Step 4: Test localStorage persistence**

Switch to PT, reload page. Verify PT is still selected.

- [ ] **Step 5: Test attraction descriptions**

On Attractions, Vote, and Leaderboard pages, switch languages. Verify descriptions change to correct language.

- [ ] **Step 6: Test Visual Playbook remains English**

Navigate to /visualplaybook. Verify all content remains in English regardless of selected language.

---

## Task 17: Commit Changes

- [ ] **Step 1: Stage all changes**

```bash
git add -A
git commit -m "feat: add multi-language support (PT, DE, ES) with browser detection and localStorage persistence"
```

Expected: Commit succeeds with all files staged.

