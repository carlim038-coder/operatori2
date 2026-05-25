
    
    let annoCorrente =Number(prompt("Inserisci l'anno corrente:"));
    let annoNascita = Number(prompt("Inserisci il tuo anno di nascita:"));

    
    let eta = annoCorrente - annoNascita;
        let anniMancanti = 100 - eta;

        let messaggio = `Hai ${eta} anni e ti mancano ${anniMancanti} anni per compierne 100.`;

        console.log(messaggio);
        