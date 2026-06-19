# Blog documentatie
## Over deze documentatie
Ik houd hier bij wat ik precies heb gedaan per opdracht.
# Deel 1
### Opdracht 1: Routing
#### 1.1 Pagina's
**Maak 4 pagina componenten aan met een passende routing** structuur:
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

**Eisen:**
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

**Eisen:**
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

**Eisen:**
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

#### 2.2 Blogpost detail pagina
Blogpost detail pagina voorzien van content.

> De Smaken van Italië (5 minuten)
Een culinaire reis door Bella Italia
Geschreven door Anna de kok op 21 september 2023 

> Italië, het land van heerlijke pasta, pizza en gelato, is een culinair paradijs dat elke fijnproever moet ervaren. In deze blog nemen we je mee op een smakelijke reis door Bella Italia. Ontdek de geheimen achter de perfecte risotto, leer hoe je zelfgemaakte pasta maakt en proef de verrukkelijke regionale gerechten van Noord tot Zuid. Bereid je voor om je smaakpapillen te verwennen in de keuken van de laarsvormige natie.

>12 reacties - 8 keer gedeeld

>Terug naar de overzichtspagina

**Eisen:**
- Data moet opgehaald worden vanuit `data.JSON`
- Maak gebruik van een helper functie voor het formatteren van de datum naar leesbare tekst.

**Wat ga ik doen?**
1. Importeer `data.JSON` in `BlogpostDetail.jsx`
2. Ik heb eerst het voorbeeld tekst in de blog detailpagina geplakt en vervang stap voor stap alle ophaalbare data met de juiste stuk code.
3. Nu is het de bedoeling dat de juiste blog wordt weergegeven, dus gebruik ik de `find()` methode om een object uit de `data.JSON` op te halen die matcht met de param: `newpost`, zodat als ik handmatig de url zou invoeren met de juiste waarde voor `newpost`, dat daarmee ook de juiste data van de betreffende blog wordt opgehaald.
4. Ik heb de route naar de blog aangepast, het is logischer om vanuit overview, over te gaan op een blog i.p.v. wanneer er op een blog wordt geklikt dat je dan de route `/new-blogpost/1` hebt. Dat is nu `/overview/1`
5. Nu ga ik de helper functie schrijven voor het formatteren van de datum. Ik maak een directory aan genaamd `helpers`.
6. Ik maak eerst het object `dutchFormat` aan om de nederlandse format op te stellen, want date wordt oorspronkelijk vanuit engelse format weergegeven.
7. Daarna, omdat de key `"created"` (datum + tijd) in het object van `data/JSON` een string is, moet dat eerst omgezet worden naar een Date object.
    ```javascript
    const parsedDate = new Date(date)
    ```
8. Daarna moet het weer omgezet worden naar een string zodat dit als tekst wordt weergegeven op de webpagina, dat gebeurt met `toLocaleDateString()`.
9. Ik ging nog even de url testen, en zag dat de pagina wit bleef als ik een niet bestaande `:newpost` invoerde. Dus bijvoorbeeld 00000.
10. Daarvoor heb ik een functie geschreven die de foutmelding afvangt:
```javascript
if (!blog) {
    return (
        <div className="page-container">
            <p>Blog niet gevonden</p>
        </div>
    )
}
```
11. Ik wilde ook nog de pagina titel aanpassen door in de useEffect Hook de waarde aan te passen van:
```javascript
 useEffect(() => {
    document.title = "Blogpost detail";
}, []);
```

naar
```javascript
 useEffect(() => {
    document.title = {blog.title};
}, []);
```

Maar dat werkte niet, omdat dit JavaScript code is en geen JSX. In JavaScript wordt `{blog.title}` gezien als een object literal en dat is niet geldig voor `document.title`.

**Dus zo werkt het wel:**
```javascript
 useEffect(() => {
    document.title =  blog ? blog.title : "Blogpost detail";
}, []);
```
---
### Opdracht 3: Formulier & Doorlinken
#### 3.1 Formulier bouwen
**Bouw formulier met de  volgende velden:**
- Titel
- Subtitel
- Auteur
- Bericht

**Eisen:**
- Alle velden moeten verplicht ingevuld worden
- Bericht moet minimaal 300 en maximaal 2000 karakters lang zijn
- Wordt er niet voldaan aan de voorwaarden dan kan het formulier niet verzonden worden

**Optioneel**  
Formulier bouwen kan op 2 manieren, kies er 1:
- Controlled components(standaard)
- React Hook Form

**Wat ga ik doen?**
1. Ik ga eerst een Input en Textarea component maken.
2. Daarna schrijf ik het formulier in `BlogpostPage.jsx` en maak de inputs met bijbehorende labels aan.
3. Nu is het tijd om elke input te koppelen aan een state, dan worden het controlled components.
   1. Ik schrijf eerst alle states op:
   ```javascript
   const title,setTitle = useState("");
   const subTitle,setSubTitle = useState("");
   const author,setAuthor = useState("");
   const messeage,setMessage = useState("");
   ```
   2. Daarna koppel ik de inputs met de states d.m.v. `onChange`
   3. Nog handleSubmit toevoegen

#### 3.2 Data verzamelen
Wanneer je op verzenden klikt, wordt het volgende gelogd:
```javascript
  {
  "title": "Wat gebruiker heeft ingevuld",
  "subtitle": "Wat gebruiker heeft ingevuld",
  "content": "Wat gebruiker heeft ingevuld, in dit geval minder dan 100 woorden",
  "author": "Voornaam achternaam",
  "created": "2023-09-21T09:30:00Z",
  "readTime": 1,
  "comments": 0,
  "shares": 0
}
```
**Eisen:**
- Je moet dit zelf toevoegen:
  - comments
  - created
  - readTime
  - shares
- Je maakt een helper-functie voor het berekenen van leestijd

**Wat ga ik doen?**
1. Ik maak een helper-functie voor `"readTime`
2. In de `handleSubmit()` onder `e.preventDefault()`, maak ik een nieuw object aan die alle invoer opslaat wanneer de gebruiker op verzendknop klikt.
3. Ik heb ook de ISO timestamp erin verwerkt
4. Daarna een console.log(newBlogPost) om de invoer te bekijken in de console.

#### 3.3 Doorlinken
Als de gebruiker het formulier heeft ingevuld en daarna is gelogd moet de gebruiker doorgestuurd worden naar de overzichtspagina

**Eisen:**
- Na het verzenden van het formulier moet er eerst gelogd worden en daarna wordt de gebruiker doorgestuurd naar de overzichtspagina.

**Wat ga ik doen?**
1. Ik importeer `import {useNavigate} from "react-router-dom";`
2. Variabele navigate toekennen aan useNavigate(). Deze moet niet in de `handleSubmit()` maar in de `BlogpostPage()`.
3. Onderaan in de `handleSubmit()` plaats ik `navigate("/overview")` die er voor zorgt dat de gebruiker wordt doorgestuurd naar de overzichtspagina.
4. Ik later nog een setTimeout functie gebruikt zodat de gebruiker eerst een succes message krijgt voordat hij wordt doorgestuurd naar de overzichtspagina.

---
# Deel 2
### Opdracht 1: Oefen-requests
#### 1.1 Blogposts ophalen
Maak een tijdelijke button en koppel asynchrone functie. Maak een request naar de backend om alle posts op te halen en log in console.

**Eisen:**
- Button
- asynchrone functie
- request naar de backend en alle data ophalen

**Wat ga ik doen?**
1. Ik maak een `Button` component aan
2. Op de homepage schrijf ik een asynchrone functie die een get request ophaalt.
3. De button wordt gekoppeld aan de asynchrone functie.
4. `https://novi-backend-api-wgsgz.ondigitalocean.app` is de base url
5. GET `/api/blogposts` is een operation die alle blogposts ophaalt
6. In de GET request hoort ook een `headers` met jouw unieke `novi-education-project-id`

#### 1.2 Post 6 ophalen
Maak nog een button en gebruik deze om de informatie over de post met `id` 6 op te halen uit de backend, log in console.

**Eisen:**
- Button
- Button moet post 6 ophalen

**Wat ga ik doen?**
1. Ik voeg een nieuwe button toe
2. Ik schrijf een nieuwe asynchrone functie voor het ophalen van data van een blog gebaseerd op `id`
3. Er wordt in de console  gelogd door ` console.log("Post 6:", response.data);` in de asynchrone functie toe te voegen
4. Bij `onClick` had ik `{fetchBlogById(6)}` gedaan, maar blijkbaar is dat fout omdat de functie meteen wordt gerenderd terwijl het pas gerendered moet worden als er op wordt geklikt.
5. Dus moet ik een callback  / arrow-function gebruiken, wanneer de functie zoals de bij de eerste button wordt aangeroepen, kan React de functie zelf later uitvoeren bij een klik, maar als je een waarde meegeeft dat wil React de functie meteen uitvoeren.

#### 1.3 Nieuwe post toevoegen
Maak nog een button en zorg at een nieuwe blogpost wordt toegevoegd aan de database, wanneer de gebruiker hier op  klikt. Met hardcoded data:
```javascript
{
  "title": "Wat gebruiker heeft ingevuld",
  "subtitle": "Wat gebruiker heeft ingevuld",
  "content": "Wat gebruiker heeft ingevuld, in dit geval minder dan 100 woorden",
  "author": "Voornaam achternaam",
  "created": "2023-09-21T09:30:00Z",
  "readTime": 1,
  "comments": 0,
  "shares": 0
}
```

**Eisen:**
- button
- asynchrone functie voor toevoegen van een post

**Wat ga ik doen?**
1. Ik maak een nieuw button aan
2. Ik maak een nieuwe asynchrone functie aan met een post request
3. Ik definieer het object: `newPost` in de asynchrone functie
4. In een post request bestaan er standaard parameters: `axios.post(url,data,config)`
5. url = base url, data = wat wordt verstuurd gaat worden, config = headers of tokens

#### 1.4 Dubbelcheck
Check of de toegevoegde post nu ook toegevoegd is in de data van alle posts

#### 1.5 Post verwijderen
Maak een button en gebruik `id` van de laatste blogpost uit de list om deze uit de backend te verwijderen.

**Eisen:**
- button
- asynchrone functie die gebruikmaakt van delete
- succes en een foutmelding

**Wat ga ik doen?**
1. Ik maak een nieuwe button aan voor het verwijderen van een post
2. Ik maak een asynchrone functie met een delete request
3. Ik maak gebruik van een callback / arrow function bij onClick omdat er een waarde wordt meegegeven in de functie
4. Ik test of bij het klikken van de delete button, daadwerkelijk posts worden verwijderd, ik heb verschillende getallen geprobeerd en ook getallen die niet in de array bestaan, ik krijg dan een foutmelding in de console in het rood, met de error message die ik in de catch had geschreven.

#### 1.6 Post wijzigen
Maak een button en gebruik `id` van de eerste blogpost uit de lijst om de subtitle te wijzigen.

**Eisen:**
- button
- Asynchrone functie
-  alle informatie meesturen ook als de velden niet worden aangepast
- succes en foutmelding
- controle uitvoeren, posts ophalen

**Wat ga ik doen?**
1. Button maken
2. Asynchrone functie met  put request voor het updaten van blogposts
3. Ik heb gebruikgemaakt van een spread operator. Dat is `...` voor de naam van een object, bijvoorbeeld ```...post```. De operator kopieërt alle data van het object, als je dan een key van dat object een nieuwe waarde geeft, schrijft de functie dat over en bevat de key van het bijbehorende object de nieuwe waarde.

---
### Opdracht 2: Alle posts ophalen en weergeven
#### 2.1 Zorg ervoor dat alle posts worden opgehaald wanneer de overzichtspagina geladen wordt. Deze log je eerst in de console.

**Wat ga ik doen?**
1. In `OverviewPage.jsx` schrijf ik een `useEffect()` hook, met een lege dependency.
```javascript
useEffect(() => {
    document.title = "Overview";
    console.log(blogData)
}, []);
```
#### 2.2 Om de posts straks te kunnen weergeven op de pagina maak je een stukje State aan, waarin je de opgehaalde posts kunt opslaan.

**Wat ga ik doen?**
1. De posts worden opgehaald vanuit een array, dus de initial state is een lege array.
```javascript
 const [posts,setPosts] = useState([]);
```

#### 2.3 Nu is het tijd om de State ook te gaan gebruiken. Zorg ervoor dat de data die gebruikt wordt om de posts op de pagina weer te geven niet meer uit het JSON-bestand komt, maar uit jouw State-variabele. Om er nu voor te zorgen dat de app niet crasht als er nog geen data is, of als er geen data opgehaald kan worden, implementeer je een extra check op de plek waar je over de posts heen mapt.

**Wat ga ik doen?**
1. De state eerst vullen met data
2. `blogData` vervangen door `posts` in de ge`map`te code.
3. Om te checken of `posts` bestaat wordt er gebruikgemaakt van optional chaining, dat doe je door een `?` na het te controleren object of element te plaatsen.

#### 2.4 Zorg ervoor dat er een passende foutmelding weergegeven wordt op de pagina wanneer het ophalen van de data mislukt. Zo weet de gebruiker altijd waar 'ie aan toe is!

**Wat ga ik doen?**
1. Ik maak een state aan voor `error`
2. Initiële waarde is `null` omdat er op dit moment nog geen fout is
3. Ik maak een try / catch blok aan in useEffect() hook, omdat daar de data wordt opgehaald.
4. De error state plaats ik in de return-statement waarbij ik gebruik maak van ternary operator. Dus als er een fout is bij het ophalen van data geef dan de foutmelding weer en zo niet geef dan alle posts weer.
5. Om te testen of de foutmelding werkt, heb ik expres bij de `try` in de useEffect() hook, blogData verkeerd geschreven, daarna kwam er inderdaad de foutmelding op het scherm.

---

### Opdracht 3: Specifieke post ophalen en weergeven
We gaan hetzelfde doen op de pagina waar je de details over één post laat zien. Hiervoor halen we natuurlijk niet weer alle posts op, maar alleen de informatie over die éne post die we willen weergeven. Doorloop hier weer dezelfde stappen:

#### 3.1 Zorg ervoor dat de juiste post wordt opgehaald (op basis van de id) wanneer de detailpagina geladen wordt. Dit log je eerst in de console.

1. dependency `[blog]` draaot bij de eerste render en elke keer als `blog` verandert. Als je een lege dependency gebruikt, dan kan `blog` nog undefined zijn.

#### 3.2 Om de post te kunnen weergeven op de pagina maak je een stukje State aan, waarin je de opgehaalde data kunt opslaan.
1. Ik begrijp soms nog niet zo goed wanneer je initiele waarde op `null` of `[]`  moet zetten
2. Bron chatgpt: `const [blogPost, setBlogPost] = useState(null);` state  moet eerst `null` zijn omdat er in het begin geen data is, en later komt er 1 blog object in. 
3. bron chatgpt: dependency = iets dat de effect opnieuw moet triggeren