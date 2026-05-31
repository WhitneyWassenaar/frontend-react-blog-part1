# Blog documentatie
## Over deze documentatie
Ik houd hier bij wat ik precies heb gedaan per opdracht.

### Opdracht 1: Routing
#### 1.1 Pagina's
Maak 4 pagina componenten aan met een passende routing structuur:
- Home pagina
- Post pagina (om een nieuwe blog te starten)
- Overzichtspagina (om blogs te bekijken)
- 404 pagina (om foute url's af te vangen)

**Wat ga ik doen?**
1. Installeer eerst `npm install react-router-dom`
2. `import { BrowserRouter as Router } from 'react-router-dom';`
3. `<Router>` om volledige applicatie omwikkelen
4. Directory `pages` aanmaken in `src`
5. Elke pagina voorzien van een directory met `.jsx` en `.css` file
6. In `App.jsx` route-definities  wrappen met `<Route>` component
7. Alle pagina url's testen en ook testen of error pagina werkt.
8. Pagina-naam als titel bovenaan iedere pagina weergeven door gebruik te maken van `useEffect` Hook. Dit importeer je eerst bij alle pagina's en dan boven de return statement plaats je de useEffect Hook. Een useEffect Hook wordt uitgevoerd na elke render, in dit geval willen we alleen na de eerste render de useEffect Hook uitvoeren, daarom gebruik je als dependency een lege array. [Ik begrijp nog niet helemaal waarom een lege array de juiste dependency is voor eenmalig uit laten voeren van de useEffect Hook]

#### 1.2 Navigatie
Maak een navigatie menu met links naar:
- 'Home'
- 'Alle posts'
- 'Nieuwe post'

Eisen:
- Menu-balk moet altijd bovenaan bij iedere pagina staan
- De link van de actieve pagina moet zichtbaar zijn als 'actief'.

**Wat ga ik doen?**
1. Ik maak een `Navigation` component aan met bijbehorende `.jsx` en `.css` files
2. Ik las even wat documentatie door over `Link` en `NavLink` op [geeksforgeeks](https://www.geeksforgeeks.org/reactjs/difference-between-navlink-an-link/)
3. `import {NavLink} from 'react-router-dom';` in `Navigation` component.
4. Alle linkjes naar voorzien van een `NavLink`
5. `NavLink` wordt in de browser omgezet naar `<a>`, je kan dus in css de `<a>` aanspreken maar omdat ik de `NavLink` al had voorzien van een `className`, wordt de link op deze manier aangesproken in css.
6. Ik heb 'Nieuwe post' veranderd naar 'Nieuwe post maken', zoals op het voorbeeld
7. Actieve link zichtbaar maken, daarvoor heb ik eerst even de video van Nova bekeken op EdHub, React, 7.2 Routing structuur implementeren, timestamp: 16:00