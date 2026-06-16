const contenedor = document.getElementById("contenedor");
const body = document.getElementById("body");
const btndark = document.getElementById("dark")
const btnlight = document.getElementById("light")
const fechaFormateada = new Date().toLocaleString('es-AR', {
        dateStyle: 'short',
        timeStyle: 'short'
    });
let notas = JSON.parse(localStorage.getItem("notas")) || [];
let personajescompletos = [];
const buscador = document.getElementById("buscador")
async function obtenerPersonajes() {
    try {

        const respuesta = await fetch("https://rickandmortyapi.com/api/character");

        const data = await respuesta.json();

        console.log(data);
        personajescompletos = data.results;
        mostrar(data.results);
        
    } catch (error) {

        console.log(error);

    }
}
body.style.textAlign = "center"
function mostrar(data) {
    contenedor.innerHTML = "";
    contenedor.innerHTML = `<p>Cantidad de personajes: ${data.length} </p> `
    contenedor.style.textAlign = "center"
    contenedor.style.color = "violet"
    contenedor.style.textShadow = "0 0 10px red, 0 0 15px red, 0 0 20px red"

    data.forEach(personaje => {

        const tarjeta = document.createElement("div");
        tarjeta.style.borderRadius = "30px"
        tarjeta.innerHTML = `
            <p>${personaje.name.toUpperCase()}</p>
            <img class="imagen" src="${personaje.image}">
            <button class="fav">❤️</button>
            <button class="det">Detalle</button>
            <h3>Nota:</h3>
            <input class="not">
            <button class="btng">Guardar</button>
        `; 
        const btng = tarjeta.querySelector(".btng")
        const inputNota = tarjeta.querySelector(".not")
        const notaGuardada = notas.find(n => n.id === personaje.id);
        if (notaGuardada) {
            inputNota.value = notaGuardada.nota;
        }
        btng.addEventListener("click", (n) =>{
            const textoNota = inputNota.value.trim();
            console.log(textoNota)
            notas = notas.filter(n => n.id !== personaje.id);
            let notanueva = {id:personaje.id, nota:textoNota, fecha:fechaFormateada}
            console.log(notanueva)
            notas.push(notanueva);
            localStorage.setItem("notas", JSON.stringify(notas))
        })
        tarjeta.style.display = "inline-block";
        tarjeta.style.padding = "30px"
        tarjeta.style.border = "10px solid rgb(27, 27, 27)"
        contenedor.appendChild(tarjeta);
       /*tarjeta.addEventListener("click",(e) =>{    
    alert(`${personaje.name} \n ${personaje.image} \n ${personaje.status}\n ${personaje.gender}\n ${personaje.origin.name}\n ${ personaje.location.name}`)
    
})
    */
    if(personaje.status == "Alive"){
            tarjeta.style.backgroundColor = "green";
       }else if(personaje.status == "unknown"){
            tarjeta.style.backgroundColor = "yellow";
        }else{
            tarjeta.style.backgroundColor = "red";
        }
    let btnFavorito = tarjeta.querySelector(".fav")
    btnFavorito.addEventListener("click", (e) =>{
         e.stopPropagation();
    localStorage.setItem("Favorito", JSON.stringify(personaje));
    alert(`${personaje.name} se añadio a favoritos`)
    });
    let btndet = tarjeta.querySelector(".det");
    console.log(btndet);
        btndet.addEventListener("click", (e) => {
        const params = new URLSearchParams();
        params.append("id", personaje.id);
        window.location.href = "nuevo.html?" + params.toString();
    });

})
 let tema = localStorage.getItem("tema")
if(tema){
    body.classList.add(tema);

}else{
    body.classList.remove("themelight");
    body.classList.add("darkk");
}
    
}
btndark.addEventListener("click", (c) =>{
    body.classList.remove("themelight");
    body.classList.add("darkk")
    localStorage.setItem("tema", "darkk")
})
btnlight.addEventListener("click", (c) =>{
    body.classList.remove("darkk");
    body.classList.add("themelight")
    localStorage.setItem("tema", "themelight")
})

buscador.addEventListener("input", (e) =>{
    console.log(e.target.value)
    const filtrados = personajescompletos.filter( pj  => {
    
    return    pj.name.toLowerCase().includes(e.target.value)
   
});
 if (filtrados.length === 0) {
        contenedor.innerHTML = `
            <p>No se encontraron personajes</p>
        `;
        return;
    }
console.log(filtrados);
mostrar(filtrados);
}) 


/*
1. Mostrar todos los personajes por consola.
   (PRIMERO MIRAR LOS RESULTADOS QUE YA ESTAN EN EL LOG)

2. Mostrar en pantalla:
   - nombre
   - imagen
   - especie

3. Crear una tarjeta HTML para cada personaje.

4. Mostrar todos los nombres en MAYÚSCULAS.

5. Mostrar arriba del contenedor:
   "Cantidad de personajes: X"

6. Implementar un buscador en tiempo real.
    Deben usar FILTER y luego INCLUDES (mirar pdfs anteriores.)
8. Mostrar el mensaje:
   "No se encontraron personajes"
   cuando no existan coincidencias.

9. Hacer que al presionar una tarjeta:
    - se ejecute un alert
    - mostrar allí:
        * nombre
        * imagen
        * estado
        * género
        * origen
        * ubicación actual
10. Cambiar el color de fondo del personaje segun:
Alive = 'green'
Dead = 'red'
Unknow = 'yellow';

Utilizar esta linea, validando esta condicion.
 tarjeta(<---ES EL ELEMENTO QUE USTEDES TENGAN DEFINIDO).style.backgroundColor = 'color'.

 11. Aplicar un lindo estilo, amigable.
    */


obtenerPersonajes();