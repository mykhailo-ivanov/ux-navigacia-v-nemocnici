# Navigácia v nemocnici

Interaktívny React prototyp pre univerzitný UX projekt. Aplikácia pomáha pacientom nájsť Kardiologickú ambulanciu v pavilóne B.

## Funkčné scenáre

- **S01:** Hlavný vstup → vyhľadanie Kardiológie → Kardiologická ambulancia → výťah B → potvrdenie príchodu.
- **S02:** Problém pri výťahu B → potvrdenie polohy → bezbariérová obchádzka cez chodbu C → potvrdenie príchodu.
- Ak bezpečná trasa nie je dostupná, aplikácia zobrazí upozornenie a kontakt na pomoc.

Prototyp obsahuje všetkých 15 obrazoviek zadania, chybový stav vyhľadávania a funkčnú históriu tlačidiel Späť.

## Spustenie

Vyžaduje Node.js a pnpm.

```bash
pnpm install
pnpm dev
```

## Kontrola projektu

```bash
pnpm typecheck
pnpm build
```

## Štruktúra

- `src/App.tsx` – stav aplikácie, scenáre a obsah obrazoviek
- `src/components/HospitalUI.tsx` – znovupoužiteľné tlačidlá, ikony, informačné riadky, diagramy a indikátory postupu
- `src/types/navigation.ts` – typy a názvy obrazoviek
- `src/index.css` – responzívny vizuálny systém a štýly
- `src/main.tsx` – vstupný bod React aplikácie
- `index.html` – HTML shell
- `vite.config.ts` – konfigurácia Vite a Tailwind CSS
- `package.json` – závislosti a skripty

Priečinky `node_modules/`, `dist/` a `build/` nie sú súčasťou zdrojového exportu a sú uvedené v `.gitignore`.
