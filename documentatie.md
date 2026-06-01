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

---
### Opdracht 2: Gebruik van data
#### 2.1 Overzichtspagina
Deze pagina moet de totale hoeveelheid posts op het platform weergeven met een nummeriek getal en een lijst van alle blogs. Deze geef je weer in het volgende format:

_De Smaken van Italië (Anna de Kok)  
12 reacties - 8 keer gedeeld_

De data haal je op van een JSON-bestand. Die moet je dus eerst nog importeren.

Eisen:
- De overzichtspagina geeft het totale aantal blogs weer
- De overzichtspagina geeft een lijst van alle blogs weer
- De titels zijn 'links' die de gebruiker doorlinkt naar de detailpagina van deze post.

**Wat ga ik doen?**
1. `data.json` uit de directory `constants` importeren als `blogData` in `OverviewPage.jsx`
2. In `OverviewPage.jsx` gebruik ik `{blogData.length}` om de totale hoeveelheid blogs weer te geven.
3. Voor het weergeven van een lijst van blogs weet ik dat ik de `map()` methode moet gebruiken. Ik wist de syntax niet meer dus heb ik de [documentatie van w3schools](https://www.w3schools.com/react/react_es6_array_map.asp) gelezen om het geheugen op te frissen 
4. Aangezien dit om een simpele lijst is van blogs, schrijf ik de functie in `OverviewPage.jsx`. 
5. Ik definieer de constante `blogs` voor `blogData`
6. Daarna schrijf ik een functie genaamd `blogList`, want dit wordt een functie die een lijst van blogs gaat weergeven.
7. Ik kies voor een ordered list zodat ik meteen kan zien of alle blogs worden weergegeven, dus een dubbele check
8. In de `<ol>` schrijf ik de map methode. Die gaat een `<li>` teruggeven. De `<li>` heeft een key nodig zodat elke list-item een eigen identiteit heeft en veranderingen gecheckt kunnen worden per item. Het is niet handig om de index van een array mee te geven, omdat de index kan veranderen bij herordenen of verwijderen van items. Daarom is het handiger om elk object een 'id' te geven, want dat verandert niet.
9. Als je de titel van een blog wilt weergeven, zou je kunnen denken dat je een index moet gebruiken zoals {blog[0].title}. Dit is echter niet correct binnen een map(). 
   1. Ten eerste is dit hardcoding, omdat je dan altijd alleen het eerste item uit de array pakt. 
   2. Ten tweede is blog binnen map() geen array, maar één object uit de array blogs. Daarom krijg je hiermee alleen het eerste object en werkt dit niet zoals bedoeld in een lijst. 
   
   3. Wanneer je de map()-methode gebruikt, wordt de hele array automatisch doorlopen, vergelijkbaar met een for-loop. 
   4. Elke iteratie geeft één object terug. Daarom kun je binnen map() gewoon {blog.title} gebruiken om de titel van elk blog weer te geven.

10. Mijn lijst wordt nu weergegeven op de pagina, maar het probleem nu is dat mijn lijst dwars door de website in de lengte naar boven gaat. Ik heb het idee dat er iets mis is met mijn CSS.
11. In `App.css` is de hoogte van mijn `.page-container` `100vh`. Dat is dus exact de schermhoogte, maar mijn lijst is langer dan dat. Ook is deze class een column dus zal de lijst in 1 column naar beneden weergegeven worden. 
12. Het is handiger om `.page-container` `min-height` mee te geven want dan is de minimale hoogte de schermgrootte en groeit de pagina mee met de grootte van de content.
13. Het doorlinken naar de detailpagina via de titel van de blog als link.
    1. Importeer eerst `{Link}` in `OverviewPage.jsx`
    2. Wrap de titel van de blog met een `<Link>` element
    3. vervang `:newpost` met `${blog.id}`
    ```javascript
         <Link to={`/new-blogpost/${blog.id}`}>
            <p>{blog.title} ({blog.author})</p>
         </Link>
    ```
14. Wat mij ook opviel was dat als ik werd doorgelinkt, bleef de menu knop "Nieuwe post maken" actief. Maar dat is iets wat ik niet wil dus gebruik ik `end` in de `Navlink` van de pagina om alleen om active alleen weer te geven als specifiek alleen dit url in de adresbalk staat . [Lees meer over de `end`](https://reactrouter.com/api/components/NavLink#end).