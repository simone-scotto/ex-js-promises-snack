/* 🎯 Bonus: Ottieni l'intero post con l'autore
Crea una funzione getPost(id) che recupera l'intero post. Concatena una seconda chiamata che aggiunge una proprietà user che contiene i dati dell'autore, recuperati dalla chiamata https://dummyjson.com/users/{post.userId}.

 */
function getPost(id) {
    return new Promise ((resolve, reject) => {
        const url = `https://dummyjson.com/posts/${id}`
        fetch (url)
        .then (res => res.json())
        .then(post => {
             fetch(`https://dummyjson.com/users/${post.userId}`)
             .then (res => res.json())           
             .then (user => {
                const fullPost = {
                    ...post ,
                user}
                resolve(fullPost)
                
                
             })
        })
        .catch(reject)
    })
 
}


getPost(5)
  .then(post => console.log("Post:", post))
  .catch(err => console.error(err));
