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


#### 1.3 Dynamic routing
Maak een nieuwe pagina-component voor de blogpost detailpagina

Eisen:
- Deze pagina is alleen te bereiken via een dynamische url
- De dynamische parameter moet worden uitgelezen door de pagina en moet als titel worden weergegeven op de pagina.
- De blog detailpagina is geen onderdeel van de menu-balk

**Wat ga ik doen?**
1. Ik maak een nieuw pagina-component aan genaamd `blogpostDetail` met bijbehorende `.jsx` en `.css` files.
2. In `App.jsx` voeg ik een `<Route>` component toe met een dynamische parameter `newpost`.  De component die aan die route is gekoppeld, wordt gerenderd.
    ```javascript
    <Route path="/new-blogpost/:newpost" element={<BlogpostDetail/>} />
    ```
3. In de `BlogpostDetail.jsx`  maak ik gebruik van de `useParams` Hook. Daarmee kan ik de waarde van de dynamische parameter `newpost` uit de url ophalen. [Lees meer over useParams Hook](https://www.geeksforgeeks.org/reactjs/reactjs-useparams-hook/).
4. Dus gebruik ik de import `import {useParams} from "react-router-dom";` in `BlogpostDetail.jsx`
5. Daarna schrijf ik boven de return-statement ` const {newpost} = useParams();` om dynamische waarde uit de url op te halen.
6. [Korte uitleg gebruik van useParams](https://www.youtube.com/watch?v=t7VmF4WsLCo) 
7. **Technisch mag alles, een route is niet gebonden aan pagina's, maar het is wel logischer om de route zo in te delen dat de gebruiker begrijpt in welke laag hij zich op de website bevindt.** Bijvoorbeeld: je hebt een website over verschillende dieren en je wilt een specifiek dier bekijken. Technisch gezien is dit mogelijk: `/contact/:naamDier`, maar logischer zou zijn `/categorieën/zeedieren/:naamDier`