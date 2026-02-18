const express = require('express')
const app = express()
const port = 3000
const ciao = "il mio Server"
const blogList = [
    {
        titolo: " Da 4s a 0.8s: Come ho velocizzato questo sito ",
        contenuto: "La velocità è tutto. Ho ridotto il tempo di caricamento del 70% ottimizzando le immagini, implementando il lazy loading e pulendo il codice CSS inutilizzato. Un sito veloce non piace solo agli utenti, ma anche a Google! Hai controllato la velocità del tuo sito oggi?",
        img: "https://share.google/cCSRFeC3Vc1GigN0Z",
        tags: ""
    },
    {
        titolo: "Smetti di usare i <div> per tutto! ",
        contenuto: "L'accessibilità e la SEO iniziano dal codice. Usa tag semantici come <main>, <article> e <section>. Migliorano la lettura per gli screen reader e aiutano i motori di ricerca a capire meglio i tuoi contenuti. La tua struttura HTML è davvero accessibile?",
        img: "https://share.google/sdYQFeUdVqcPxIP0t",
        tags: ""
    },
    {
        titolo: "Lo scheletro del successo: Wireframing Time",
        contenuto: "Prima del codice, c'è la logica. Oggi sto definendo l'architettura delle informazioni per un nuovo e-commerce. Partire dai wireframe permette di testare l'esperienza utente (UX) prima ancora di scrivere una riga di CSS. Meglio prevenire che riscrivere!",
        img: "https://share.google/ABBaVO7bJrhSrf2Hf",
        tags: ""
    },
    {
        titolo: "Perché ho scelto Next.js per il mio ultimo progetto ",
        contenuto: "erver-side rendering, ottimizzazione automatica delle immagini e routing semplificato. Next.js continua a essere il mio framework preferito per applicazioni scalabili e performanti. Qual è il vostro stack preferito in questo momento?",
        img: "https://share.google/b7triV5p1eF7OopcK",
        tags: ""
    },
    {
        titolo: "Il tuo sito è al sicuro? ",
        contenuto: "Un certificato SSL scaduto o un plugin non aggiornato possono distruggere la fiducia dei tuoi clienti. Oggi ho completato un audit di sicurezza per un cliente, implementando header di sicurezza e policy di protezione dati. Non aspettare un attacco per correre ai ripari.",
        img: "https://share.google/T0f2AW37GOY7nsC8j",
        tags: ""
    }
]


app.get('/', (req, res) => {
    res.send(ciao)
})
app.get('/bacheca', (req,res)=>{
    res.send(blogList)
})
app.listen(port, () => {
    console.log(port)
})