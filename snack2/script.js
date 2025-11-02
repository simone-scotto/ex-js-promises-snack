/* Crea la funzione lanciaDado() che restituisce una Promise che, dopo 3 secondi, genera un numero casuale tra 1 e 6. Tuttavia, nel 20% dei casi, il dado si "incastra" e la Promise va in reject.
 */

function lanciaDado() {
    return new Promise ((resolve, reject) => {
        setTimeout(() => {
            const lancioFallito = Math.random() < 0.2
            if (lancioFallito) {
                reject ("lancio fallito, riprova")
            }
            else {
                const risultato = Math.floor(Math.random() * 6) + 1
                resolve (risultato)
            }

        }, 3000)
    })
} 


lanciaDado()
    .then ( risultato => console.log('Risultato:', risultato))
    .catch( err => console.error(err))