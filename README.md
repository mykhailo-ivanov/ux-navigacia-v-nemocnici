# Navigácia v nemocnici

**3. odovzdávka – Implementovaný prototyp a reflexia**  
**Autor:** Mykhailo Ivanov  
**Predmet:** Používateľské rozhrania a používateľský zážitok (TUKE)

Interaktívna webová aplikácia, ktorá pomáha pacientovi nájsť kardiologickú ambulanciu v pavilóne B na 2. poschodí a zorientovať sa aj pri nepriechodnej časti trasy. Nemocnica, oddelenia a navigačné údaje sú **modelové**. Aplikácia nevyužíva reálne GPS ani aktuálne údaje o prevádzke nemocnice.

## Funkčné scenáre

- **S01 – Príchod na plánované vyšetrenie:** Hlavný vstup → vyhľadanie „Kardiológia“ → výber Kardiologickej ambulancie → zobrazenie trasy cez chodbu B a výťah B → navigácia na 2. poschodie → potvrdenie príchodu.
- **S02 – Nepriechodný úsek trasy:** Nahlásenie problému pri výťahu B → potvrdenie aktuálnej polohy → výber bezbariérovej obchádzky cez chodbu C → pokračovanie v navigácii → potvrdenie príchodu.
- **Neštandardný stav:** Ak trasa bez výťahu nie je dostupná alebo používateľ nevie potvrdiť svoju polohu, aplikácia zobrazí upozornenie a možnosti získania pomoci.

Implementácia vychádza z 15 obrazoviek digitálneho prototypu. Obsahuje textové vyhľadávanie, chybové hlásenie pri nenájdenom oddelení, navigačné pokyny, alternatívnu trasu a možnosť vrátiť sa na predchádzajúcu obrazovku.

## Inštalácia a spustenie

Projekt vyžaduje **Node.js** a správcu balíkov **pnpm**.

```bash
pnpm install
pnpm dev
```

Po spustení otvorte lokálnu adresu, ktorú vypíše Vite v termináli.

Kontrola typov a produkčná zostava:

```bash
pnpm typecheck
pnpm build
```

Náhľad produkčnej zostavy:

```bash
pnpm preview
```

## Technológie a štruktúra

Aplikácia používa **HTML, CSS, React, TypeScript a Vite**. Rozloženie je prispôsobené mobilným aj väčším obrazovkám. Rozhranie používa slovenský jazyk, jednotné komponenty a vizuálny systém. Prvky prístupnosti zahŕňajú pomenované formulárové polia, chybové hlásenia, viditeľný fokus, presun fokusu pri zmene obrazovky a popisy navigačných diagramov.

- `src/App.tsx` – stav aplikácie, navigácia medzi obrazovkami a scenáre.
- `src/components/HospitalUI.tsx` – opakovane použiteľné komponenty rozhrania.
- `src/types/navigation.ts` – typy a názvy obrazoviek.
- `src/index.css` – responzívny dizajnový systém a štýly.
- `src/main.tsx` – vstupný bod React aplikácie.
- `index.html` – HTML dokument.
- `package.json` a `pnpm-lock.yaml` – závislosti a skripty.
- `vite.config.ts` a `tsconfig.json` – konfigurácia vývoja a TypeScriptu.

Adresáre `node_modules/`, `dist/` a `build/` nie sú súčasťou zdrojového kódu odovzdaného v repozitári.

## Výsledok a zmeny oproti digitálnemu prototypu

Digitálny prototyp V2 vytvorený vo Figma Design slúžil ako vizuálny a interakčný podklad. Na jeho základe vznikla implementácia vo Figma Make, z ktorej bol exportovaný React/TypeScript projekt.

Najdôležitejšie rozdiely oproti klikateľnému prototypu:

1. **Funkčné vyhľadávanie:** Používateľ môže napísať názov oddelenia; pri neúspešnom vyhľadávaní dostane zrozumiteľnú spätnú väzbu. Vo Figma V2 bolo vyhľadávacie pole predovšetkým vizuálnou súčasťou prototypu.
2. **Stavové správanie:** React aplikácia spracúva navigáciu, potvrdenie polohy, výber obchádzky a nedostupnosť trasy pomocou aplikačného stavu, nielen prepojení medzi obrazovkami.
3. **Responzívne a prístupné rozhranie:** Implementácia sa prispôsobuje rôznym šírkam obrazovky a obsahuje podporu ovládania klávesnicou a pomocné popisy.
4. **Komponentová štruktúra:** Opakované prvky rozhrania a typy navigácie sú oddelené do samostatných súborov.

V predchádzajúcej etape bolo testovaných päť účastníkov na digitálnom prototype V1. Podľa záznamov druhej odovzdávky všetci piati samostatne dokončili S01, obchádzku v S02 aj získanie pomoci pri nedostupnej trase. Účastníci neuviedli konkrétne návrhy na zmeny. Vizuálne úpravy vo Figma V2 preto vychádzali najmä z doplnkovej UX kontroly, nie z pripomienok účastníkov.

**Tieto výsledky nie sú výsledkami nového používateľského testovania implementovanej React aplikácie.**

### Úpravy po exporte z Figma Make

Po exporte React projektu bola upravená konfigurácia `vite.config.ts`, aby aplikácia fungovala samostatne bez interných súborov Figma Make.

V súbore `src/index.css` boli obnovené chýbajúce pravidlá responzívneho rozloženia pre hlavičku, karty, formuláre a navigačné diagramy.

V `src/App.tsx` boli upravené texty na obrazovke pomoci, aby prototyp neuvádzal fiktívne telefónne číslo ako reálny kontakt.

Funkčnosť aplikácie bola overená lokálne. Responzívne zobrazenie bolo skontrolované pri šírkach 390 px a 1280 px. Kontrola TypeScriptu a produkčná zostava prešli úspešne.

Zmeny sú zaznamenané v histórii Git repozitára.

## Kritická reflexia

**Pôvodné rozhodnutie, ktoré sa ukázalo ako nesprávne:**

V prvom prototype bolo vyhľadanie kardiológie riešené vopred určeným výberom a prechodom na ďalšiu obrazovku. Takýto postup stačil na otestovanie scenára, ale nereprezentoval skutočné zadávanie názvu oddelenia. V implementácii bol preto použitý textový vstup s kontrolou hľadanej hodnoty a chybovým hlásením.

**Nevyriešený problém:**

Aplikácia nepozná skutočnú polohu pacienta ani aktuálnu priechodnosť chodieb. Potvrdenie polohy a dostupnosť alternatívnej trasy sú simulované, preto prototyp nie je určený na navigáciu v reálnej nemocnici.

**Ďalšia iterácia:**

Otestoval by som implementovanú aplikáciu na mobilnom telefóne aj počítači, najmä vyhľadávanie, zrozumiteľnosť pokynov pri výťahu, voľbu obchádzky a situáciu, keď vhodná trasa nie je dostupná. Na základe pozorovania by som spresnil problematické pokyny a spôsob potvrdzovania polohy.

## Použitie generatívnej AI

**Použitie AI:** Áno.

**Použité nástroje:** ChatGPT, Figma AI, Figma Make.

**Účely použitia:**

- **ChatGPT:** Pomoc pri formulovaní scenárov a textov, príprave podkladov, kontrole požiadaviek, doplnkovej UX analýze a dokumentácii.
- **Figma AI:** Pomoc pri úprave vizuálneho digitálneho prototypu V2 a jeho interakčných prvkov.
- **Figma Make:** Vytvorenie funkčného React/TypeScript prototypu, obrazoviek, navigácie, responzívneho rozloženia a komponentov.

**Príklad kritického posúdenia a úpravy výstupu AI:**

Po prvom vygenerovaní aplikácie vo Figma Make bola väčšia časť rozhrania a logiky sústredená v `src/App.tsx`. Tento návrh som nepovažoval za dostatočne prehľadný na údržbu, preto som zadal následnú požiadavku na oddelenie znovupoužiteľných komponentov a navigačných typov.

Výsledkom boli súbory `src/components/HospitalUI.tsx` a `src/types/navigation.ts`. Dôvodom bolo zlepšenie čitateľnosti, opätovného použitia a ďalšej upraviteľnosti kódu. Reštrukturalizáciu vykonal Figma Make na základe môjho spresneného zadania.

Scenáre som skontroloval v interaktívnej verzii. Figma Make uviedol úspešnú kontrolu typov a zostavenie projektu. Použitie AI nenahrádza vlastné posúdenie výsledku ani používateľské testovanie. Za odovzdaný obsah zodpovedá autor.

## Videoprezentácia

**YouTube (Unlisted):** https://youtu.be/CA9DAvrRnEg

Videoprezentácia trvá 2 minúty a 30 sekúnd. Demonštruje hlavný scenár S01, problémový scenár S02 s bezbariérovou obchádzkou cez chodbu C, nedostupnosť trasy a získanie pomoci. Zároveň ukazuje responzívne zobrazenie aplikácie na mobilnej a desktopovej obrazovke.

## Nepovinné podklady

- [Digitálny prototyp V2 – Figma Design](https://www.figma.com/design/QXWy2nTeQ2Xl6zrHtjiRbB/UX-Ivanov-Mykhailo-%E2%80%93-V2)
- [Interaktívny prototyp V2 – Figma](https://www.figma.com/proto/QXWy2nTeQ2Xl6zrHtjiRbB/UX-Ivanov-Mykhailo-%E2%80%93-V2?scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&node-id=2-2)
