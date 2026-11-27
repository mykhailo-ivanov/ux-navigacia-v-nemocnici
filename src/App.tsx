
import { FormEvent, useEffect, useRef, useState } from 'react'
import {
  Button,
  Icon,
  InfoRow,
  Progress,
  RouteDiagram,
  StepCard,
} from './components/HospitalUI'
import { screenTitles, type Screen } from './types/navigation'

function App() {
  const [screen, setScreen] = useState<Screen>('home')
  const [history, setHistory] = useState<Screen[]>([])
  const [query, setQuery] = useState('')
  const [searchedQuery, setSearchedQuery] = useState('')
  const [searchError, setSearchError] = useState('')

  const headingRef = useRef<HTMLHeadingElement>(null)

  // Navigation between screens
  const go = (next: Screen) => {
    setHistory((items) => [...items, screen])
    setScreen(next)
  }

  const back = () => {
    const previous = history.at(-1)

    if (!previous) return

    setHistory((items) => items.slice(0, -1))
    setScreen(previous)
  }

  const reset = () => {
    setScreen('home')
    setHistory([])
    setQuery('')
    setSearchedQuery('')
    setSearchError('')
  }

  // Move keyboard focus to the new screen heading
  useEffect(() => {
    headingRef.current?.focus()
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [screen])

  // Search for a hospital department
  const submitSearch = (event: FormEvent) => {
    event.preventDefault()

    const normalized = query.trim().toLocaleLowerCase('sk')

    if (!normalized) {
      setSearchError('Napíšte názov oddelenia alebo ambulancie.')
      return
    }

    setSearchError('')
    setSearchedQuery(query.trim())
    go('results')
  }

  const hasCardiologyResult = ['kard', 'srd', 'card'].some((term) =>
    searchedQuery.toLocaleLowerCase('sk').includes(term),
  )

  const titlesWithBack = !['home', 'arrival'].includes(screen)

  return (
    <div className="app">
      {/* Header */}
      <header className="topbar">
        <button
          className="brand"
          onClick={reset}
          aria-label="Prejsť na domovskú obrazovku"
        >
          <span className="brand__mark">
            <Icon name="building" size={24} />
          </span>

          <span>
            <strong>Nemocnica</strong>
            <small>Navigácia v budove</small>
          </span>
        </button>

        <button
          className="topbar__help"
          onClick={() => go('help')}
        >
          <Icon name="help" size={20} />
          <span>Potrebujem pomoc</span>
        </button>
      </header>

      <main className="main" id="main-content">
        {/* Page heading and back navigation */}
        <div className="page-head">
          {titlesWithBack && history.length > 0 && (
            <button
              className="back-button"
              onClick={back}
              aria-label="Späť na predchádzajúcu obrazovku"
            >
              <Icon name="back" size={20} />
              Späť
            </button>
          )}

          <p className="eyebrow">{screenTitles[screen]}</p>

          <h1 ref={headingRef} tabIndex={-1}>
            {screen === 'home'
              ? 'Kam sa potrebujete dostať?'
              : screenTitles[screen]}
          </h1>
        </div>

        <section className="screen" aria-live="polite">
          {/* 01: Home */}
          {screen === 'home' && (
            <div className="home-layout">
              <div className="hero-card">
                <div className="hero-card__art" aria-hidden="true">
                  <div className="hospital-art">
                    <Icon name="building" size={82} />
                  </div>

                  <span className="art-route" />
                  <span className="art-dot art-dot--one" />
                  <span className="art-dot art-dot--two" />
                </div>

                <div className="hero-card__content">
                  <span className="status-pill">
                    <span />
                    Nachádzate sa pri hlavnom vstupe
                  </span>

                  <h2>Nájdite oddelenie rýchlo a bez stresu</h2>

                  <p>
                    Vyhľadajte ambulanciu alebo oddelenie a my
                    vás prevedieme nemocnicou krok za krokom.
                  </p>

                  <Button
                    onClick={() => go('search')}
                    icon="search"
                  >
                    Nájsť oddelenie
                  </Button>
                </div>
              </div>

              <div className="quick-grid">
                <button
                  className="quick-card"
                  onClick={() => go('search')}
                >
                  <span>
                    <Icon name="search" />
                  </span>
                  <strong>Vyhľadať cieľ</strong>
                  <small>Podľa názvu oddelenia</small>
                </button>

                <button
                  className="quick-card"
                  onClick={() => go('help')}
                >
                  <span>
                    <Icon name="help" />
                  </span>
                  <strong>Pomoc a informácie</strong>
                  <small>Informácie o pomoci v budove</small>
                </button>
              </div>
            </div>
          )}

          {/* 02: Search */}
          {screen === 'search' && (
            <div className="narrow">
              <p className="lead">
                Zadajte názov ambulancie, oddelenia alebo lekára.
              </p>

              <form
                onSubmit={submitSearch}
                className="search-form"
              >
                <label htmlFor="department">
                  Názov oddelenia
                </label>

                <div className="search-field">
                  <Icon name="search" size={22} />

                  <input
                    id="department"
                    autoFocus
                    value={query}
                    onChange={(event) => {
                      setQuery(event.target.value)
                      setSearchError('')
                    }}
                    placeholder="Napríklad Kardiológia"
                    aria-describedby={
                      searchError ? 'search-error' : 'search-hint'
                    }
                    aria-invalid={Boolean(searchError)}
                  />
                </div>

                {searchError ? (
                  <p
                    className="form-error"
                    id="search-error"
                    role="alert"
                  >
                    {searchError}
                  </p>
                ) : (
                  <p className="hint" id="search-hint">
                    Môžete zadať aj časť názvu.
                  </p>
                )}

                <Button type="submit" icon="arrow">
                  Vyhľadať
                </Button>
              </form>

              <div className="suggestions">
                <h2>Často hľadané</h2>

                {[
                  'Kardiológia',
                  'Rádiológia',
                  'Centrálna recepcia',
                ].map((item) => (
                  <button
                    key={item}
                    onClick={() => {
                      setQuery(item)
                      setSearchError('')
                    }}
                  >
                    <Icon name="building" size={18} />
                    {item}
                    <Icon name="arrow" size={18} />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* 03: Search results */}
          {screen === 'results' && (
            <div className="narrow">
              <p className="results-count">
                Výsledky pre <strong>„{searchedQuery}“</strong>
              </p>

              {hasCardiologyResult ? (
                <button
                  className="result-card"
                  onClick={() => go('destination')}
                >
                  <span className="result-card__icon">
                    <Icon name="building" size={28} />
                  </span>

                  <span className="result-card__copy">
                    <strong>Kardiologická ambulancia</strong>
                    <small>Pavilón B · 2. poschodie</small>
                    <em>Modelové údaje nemocnice</em>
                  </span>

                  <Icon name="arrow" />
                </button>
              ) : (
                <div className="empty-state">
                  <span>
                    <Icon name="search" size={34} />
                  </span>

                  <h2>Nenašli sme žiadne oddelenie</h2>

                  <p>
                    Skontrolujte názov alebo skúste zadať
                    všeobecnejší výraz.
                  </p>

                  <Button variant="secondary" onClick={back}>
                    Upraviť vyhľadávanie
                  </Button>

                  <Button
                    variant="text"
                    onClick={() => go('help')}
                  >
                    Požiadať o pomoc
                  </Button>
                </div>
              )}
            </div>
          )}

          {/* 04: Destination */}
          {screen === 'destination' && (
            <div className="content-grid">
              <div className="destination-card">
                <div className="destination-card__head">
                  <span>
                    <Icon name="building" size={32} />
                  </span>

                  <div>
                    <p>Vaším cieľom je</p>
                    <h2>Kardiologická ambulancia</h2>
                  </div>
                </div>

                <div className="info-list">
                  <InfoRow
                    icon="location"
                    label="Budova"
                    value="Pavilón B"
                  />
                  <InfoRow
                    icon="stairs"
                    label="Podlažie"
                    value="2. poschodie"
                  />
                  <InfoRow
                    icon="route"
                    label="Číslo dverí"
                    value="B 214"
                  />
                </div>
              </div>

              <div className="summary-panel">
                <h2>Odhad trasy</h2>

                <div className="metric-row">
                  <span>
                    <strong>6 min</strong>
                    <small>čas chôdze</small>
                  </span>
                  <span>
                    <strong>280 m</strong>
                    <small>vzdialenosť</small>
                  </span>
                </div>

                <p>
                  <Icon name="elevator" size={20} />
                  Trasa vedie výťahom B
                </p>

                <Button
                  onClick={() => go('route')}
                  icon="arrow"
                >
                  Zobraziť trasu
                </Button>
              </div>
            </div>
          )}

          {/* 05: Original route */}
          {screen === 'route' && (
            <div className="content-grid content-grid--map">
              <RouteDiagram />

              <div className="route-summary">
                <span className="status-pill">
                  <span />
                  Trasa je dostupná
                </span>

                <h2>Hlavný vstup → Kardiológia</h2>

                <div className="route-meta">
                  <InfoRow
                    icon="route"
                    label="Vzdialenosť"
                    value="280 metrov"
                  />
                  <InfoRow
                    icon="elevator"
                    label="Prístup"
                    value="Výťah B"
                  />
                </div>

                <div className="notice">
                  <Icon name="location" size={21} />
                  <p>
                    Začíname pri hlavnom vstupe,
                    kde sa práve nachádzate.
                  </p>
                </div>

                <Button
                  onClick={() => go('navigation')}
                  icon="arrow"
                >
                  Spustiť navigáciu
                </Button>
              </div>
            </div>
          )}

          {/* 06: Navigation */}
          {screen === 'navigation' && (
            <div className="navigation-layout">
              <Progress current={1} total={3} />

              <div className="instruction-card">
                <div className="direction-icon">
                  <Icon name="arrow" size={48} />
                </div>

                <p>Pokračujte rovno</p>
                <h2>Prejdite hlavnou chodbou 80 metrov</h2>
                <small>
                  Výťah B bude po vašej pravej strane.
                </small>
              </div>

              <div className="action-row">
                <Button
                  onClick={() => go('elevator')}
                  icon="arrow"
                >
                  Som pri výťahu B
                </Button>

                <Button
                  variant="danger"
                  onClick={() => go('problem')}
                  icon="warning"
                >
                  Na trase je problém
                </Button>
              </div>
            </div>
          )}

          {/* 07: Elevator */}
          {screen === 'elevator' && (
            <div className="navigation-layout">
              <Progress current={2} total={3} />

              <div className="instruction-card instruction-card--elevator">
                <div className="elevator-visual">
                  <span>2</span>
                  <Icon name="elevator" size={72} />
                </div>

                <div>
                  <p>Výťah B</p>
                  <h2>Vyvezte sa na 2. poschodie</h2>
                  <small>
                    Po vystúpení odbočte doprava.
                    Ambulancia B 214 je na konci chodby.
                  </small>
                </div>
              </div>

              <div className="action-row">
                <Button
                  onClick={() => go('arrival')}
                  icon="check"
                >
                  Som na 2. poschodí
                </Button>

                <Button
                  variant="danger"
                  onClick={() => go('problem')}
                  icon="warning"
                >
                  Výťah nie je dostupný
                </Button>
              </div>
            </div>
          )}

          {/* 08: Arrival */}
          {screen === 'arrival' && (
            <div className="arrival">
              <div className="arrival__check">
                <Icon name="check" size={58} />
              </div>

              <p className="eyebrow">
                Navigácia dokončená
              </p>

              <h2>Ste na mieste</h2>

              <p>
                Dorazili ste ku Kardiologickej ambulancii.
              </p>

              <div className="door-sign">
                <small>Pavilón B · 2. poschodie</small>
                <strong>B 214</strong>
                <span>Kardiologická ambulancia</span>
              </div>

              <Button onClick={reset}>
                Ukončiť navigáciu
              </Button>
            </div>
          )}

          {/* 09: Route problem */}
          {screen === 'problem' && (
            <div className="narrow">
              <div className="warning-hero">
                <span>
                  <Icon name="warning" size={34} />
                </span>

                <div>
                  <h2>Čo sa stalo?</h2>
                  <p>Pomôžeme vám nájsť inú trasu.</p>
                </div>
              </div>

              <div
                className="choice-list"
                role="group"
                aria-label="Typ problému"
              >
                <button onClick={() => go('location')}>
                  <span>
                    <Icon name="elevator" />
                  </span>
                  <strong>Výťah B nefunguje</strong>
                  <Icon name="arrow" />
                </button>

                <button onClick={() => go('location')}>
                  <span>
                    <Icon name="warning" />
                  </span>
                  <strong>Chodba je uzavretá</strong>
                  <Icon name="arrow" />
                </button>

                <button onClick={() => go('location')}>
                  <span>
                    <Icon name="route" />
                  </span>
                  <strong>Neviem pokračovať</strong>
                  <Icon name="arrow" />
                </button>
              </div>
            </div>
          )}

          {/* 10: Location confirmation */}
          {screen === 'location' && (
            <div className="content-grid content-grid--location">
              <div className="location-map">
                <div className="location-map__pulse">
                  <Icon name="location" size={34} />
                </div>

                <span>Výťah B</span>
                <small>Prízemie · Pavilón B</small>
              </div>

              <div className="route-summary">
                <p className="eyebrow">
                  Kontrola polohy
                </p>

                <h2>Ste pred výťahom B?</h2>

                <p>
                  Potvrďte miesto, aby sme mohli
                  vypočítať bezpečnú obchádzku.
                </p>

                <Button
                  onClick={() => go('routeType')}
                  icon="check"
                >
                  Áno, som tu
                </Button>

                <Button
                  variant="secondary"
                  onClick={() => go('help')}
                >
                  Nie, potrebujem pomoc
                </Button>
              </div>
            </div>
          )}

          {/* 11: Route type */}
          {screen === 'routeType' && (
            <div className="narrow narrow--wide">
              <p className="lead">
                Vyberte trasu, ktorá vám najviac vyhovuje.
              </p>

              <div className="route-options">
                <button onClick={() => go('newRoute')}>
                  <span className="route-options__icon">
                    <Icon name="wheelchair" size={31} />
                  </span>

                  <span>
                    <strong>Bezbariérová obchádzka</strong>
                    <small>
                      Výťah C · bez schodov · približne 9 min
                    </small>
                    <em>Odporúčame</em>
                  </span>

                  <Icon name="arrow" />
                </button>

                <button onClick={() => go('unavailable')}>
                  <span className="route-options__icon">
                    <Icon name="stairs" size={31} />
                  </span>

                  <span>
                    <strong>Najkratšia trasa</strong>
                    <small>
                      Schodisko · približne 5 min
                    </small>
                    <em className="muted-tag">
                      Overiť dostupnosť
                    </em>
                  </span>

                  <Icon name="arrow" />
                </button>
              </div>
            </div>
          )}

          {/* 12: Alternative route */}
          {screen === 'newRoute' && (
            <div className="content-grid content-grid--map">
              <RouteDiagram detour />

              <div className="route-summary">
                <span className="accessible-pill">
                  <Icon name="wheelchair" size={18} />
                  Bezbariérová trasa
                </span>

                <h2>Obchádzka cez chodbu C</h2>

                <p>
                  Táto trasa obchádza nefunkčný výťah B
                  a pokračuje k výťahu C.
                </p>

                <div className="metric-row">
                  <span>
                    <strong>9 min</strong>
                    <small>čas chôdze</small>
                  </span>
                  <span>
                    <strong>410 m</strong>
                    <small>vzdialenosť</small>
                  </span>
                </div>

                <Button
                  onClick={() => go('detour')}
                  icon="arrow"
                >
                  Spustiť novú trasu
                </Button>
              </div>
            </div>
          )}

          {/* 13: Detour instructions */}
          {screen === 'detour' && (
            <div className="navigation-layout">
              <Progress current={1} total={3} />

              <div className="detour-list">
                <StepCard number={1} active>
                  <h2>Odbočte do chodby C</h2>
                  <p>
                    Sledujte zelené označenie C.
                    Pokračujte 120 metrov rovno.
                  </p>
                </StepCard>

                <StepCard number={2}>
                  <h2>Použite výťah C</h2>
                  <p>Vyvezte sa na 2. poschodie.</p>
                </StepCard>

                <StepCard number={3}>
                  <h2>Pokračujte k dverám B 214</h2>
                  <p>
                    Prejdite spojovacou chodbou
                    do pavilónu B.
                  </p>
                </StepCard>
              </div>

              <div className="action-row">
                <Button
                  onClick={() => go('arrival')}
                  icon="check"
                >
                  Dorazil/a som
                </Button>

                <Button
                  variant="danger"
                  onClick={() => go('unavailable')}
                  icon="warning"
                >
                  Trasa nie je dostupná
                </Button>
              </div>
            </div>
          )}

          {/* 14: Unavailable route */}
          {screen === 'unavailable' && (
            <div className="narrow">
              <div className="unavailable-card">
                <span>
                  <Icon name="warning" size={42} />
                </span>

                <h2>
                  Bezpečná trasa momentálne nie je dostupná
                </h2>

                <p>
                  Výťah B je mimo prevádzky a ďalšia trasa
                  môže obsahovať schody. Nepokračujte bez pomoci.
                </p>

                <div className="notice">
                  <Icon name="help" size={22} />
                  <p>
                    Oslovte najbližšieho člena personálu
                    alebo požiadajte o pomoc na recepcii.
                  </p>
                </div>

                <Button
                  onClick={() => go('help')}
                  icon="arrow"
                >
                  Požiadať o pomoc
                </Button>

                <Button variant="secondary" onClick={back}>
                  Skúsiť inú trasu
                </Button>
              </div>
            </div>
          )}

          {/* 15: Assistance */}
          {screen === 'help' && (
            <div className="content-grid">
              <div className="help-card">
                <span className="help-card__icon">
                  <Icon name="help" size={36} />
                </span>

                <h2>Sme tu pre vás</h2>

                <p>
                  Ak si nie ste istí trasou,
                  zostaňte na mieste a požiadajte o pomoc.
                </p>

                <div className="notice" role="note">
                  <Icon name="help" size={22} />

                  <p>
                    Toto je ukážkový prototyp s modelovými
                    údajmi. Ak potrebujete pomoc, obráťte
                    sa na personál pri hlavnom vstupe.
                  </p>
                </div>
              </div>

              <div className="help-options">
                <h2>Ďalšie možnosti</h2>

                <div className="info-row">
                  <span className="info-row__icon">
                    <Icon name="location" />
                  </span>

                  <span>
                    <small>Osobná pomoc</small>
                    <strong>Informácie pri hlavnom vstupe</strong>
                  </span>
                </div>

                <div className="info-row">
                  <span className="info-row__icon">
                    <Icon name="building" />
                  </span>

                  <span>
                    <small>Najbližší personál</small>
                    <strong>Recepcia pavilónu B</strong>
                  </span>
                </div>

                <Button variant="secondary" onClick={reset}>
                  Späť na domov
                </Button>
              </div>
            </div>
          )}
        </section>
      </main>

      <footer>
        <span>Nemocničný navigačný systém</span>
        <span>Demo – modelová nemocnica</span>
      </footer>
    </div>
  )
}

export default App
