# Muziek & Media Lab

Een rustig, leerlinggericht prototype voor het atelier **Muziek & Media** van OV+ Egmont & Hoorn.

## v0.2
- zes routes: Explorer, Musician, Producer, Designer, Media Maker en Coder
- drie soorten uitdaging: Explore, Create en Deep Dive
- vijf zelfstandige startmissies
- responsive voor Chromebook en smartphone
- OV+ Helder-vormgeving
- leerlingaccounts via gebruikersnaam en toegangscode; voortgang en feedback worden via Supabase bewaard

Het Lab is geen niveausysteem. Een leerling kan per domein een andere route of uitdaging kiezen.

## Screenshotcontrole voor Coding Island

- Op de laatste stap van Coder-quickmissies kan de leerling een PNG/JPG/WebP-screenshot (max. 4 MB) kiezen.
- Na twee expliciete privacybevestigingen wordt Puter.js pas geladen wanneer de leerling de AI-controle start. De browser geeft het gekozen `File`-object rechtstreeks als media-invoer door aan `puter.ai.chat()`; het bestand wordt niet naar de cloudbestandsopslag of Supabase van dit platform geschreven.
- De AI vergelijkt het zichtbare resultaat met de missie en checklist. Alleen een `approved` resultaat met minstens 75% door de AI ingeschatte visuele zekerheid, zonder ontbrekende criteria en met een teruggegeven beoordeling voor elk checklistpunt, wordt automatisch als voltooid opgeslagen. Bij onzichtbare functionaliteit vraagt de AI een leerkracht om te controleren. Dit AI-percentage is geen gekalibreerde maat of auteurschapsbewijs.
- De screenshot zelf wordt niet door deze code in Supabase of Puters cloudbestandsopslag opgeslagen. De gestructureerde beoordelingsuitkomst wordt samen met de voortgang opgeslagen. De externe AI-dienst en modelaanbieder verwerken de afbeelding en kunnen eigen logs of bewaartermijnen hanteren.
- Dit is een client-side controle en kan via browsertools of een directe database/RPC-aanroep worden omzeild. Voor betrouwbare schoolbeoordeling moet de server/backend de bewijsstatus valideren en mogen alleen bevoegde leerkrachten een handmatige beoordeling bevestigen.
- Puter vereist een eigen account en gebruikt een User-Pays-model: elke leerling verbruikt de eigen maandelijkse AI-toelage; na overschrijding kan Puter een betaalde upgrade voorstellen. De school moet deze regeling expliciet goedkeuren vóór leerlingen de controle gebruiken.

## Privacy en juridische pagina

`legal.html` bevat een concept van privacy-, cookie-, gebruiks- en copyrightinformatie. Vul alle tekstvelden tussen `[...]` aan met de officiële gegevens van de verwerkingsverantwoordelijke, rechtsgronden, bewaartermijnen, privacycontacten, verwerkers en eventuele internationale doorgiften. Laat de definitieve tekst en de geschiktheid van Puter voor gebruik met leerlingen controleren door de school en haar DPO.

De huidige code gebruikt geen analytics- of advertentietrackers. Daarom toont `legal.js` een informatiebalk en geen toestemmingsbanner voor optionele cookies. Voeg bij toekomstige analytics/trackers eerst een echte opt-in-toestemmingslaag toe.
