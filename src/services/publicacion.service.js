export async function obtenerPublicaciones(){
    let publicaciones=[];
    // primises
    // fetch("https://dev.to/api/articles")
    // .then(respuesta => respuesta.json())
    // .then(json => {
    //     publicaciones = json;
    // });

    //async/await
    const response=await fetch("https://dev.to/api/articles");// espera
    const json= await response.json();//captura guardamos en una variable y devuelve
    publicaciones = json;
    return publicaciones;
}