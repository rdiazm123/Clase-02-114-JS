// let frutas = ["Manzana", "Pera"];

// frutas.push("Naranja");

// console.log(frutas);

// let verduras = ["Apio", "Lechuga"];

// verduras.unshift("repollo");

// console.log(verduras);

// const mensaje = document.getElementById("mensaje");
// mensaje.innerHTML = "<h1> Bienvenidos a Fronted</h1>";

// //mensaje.innerHTML = `"<h2> Bienvenidos a Fronted</h2>"
// //<p>Nombre: Eric</p>
// //<p>Asignatura: Frontend</p>`;

const btnValidar = document.getElementById(btnValidar);
const contenedorErrores = document.getElementById("errores");

btnValidar.addEventListener("click", () => {

    //Limpiar contenedor
    contenedorErrores.innerHTML = "";

    const nombre = document.getElementsById("nombre").value.trim();

    const correo = document.getElementsById("correo").value.trim();

    const semestre = document.getElementsById("semestre").value;

    const carrera = document.getElementsById("carrera").value;

    const promedio = document.getElementsById("promedio").value;

    const fechaNacimiento = document.getElementsById("fechaNacimiento").value;

    //arreglo Vacio va almacenar los errores del usuario

    let errores = [];

    //Validaciones
    //Validaciones nombre vacio
    if (nombre === "") {
        errores.push("debes ingresar el nombre");
    }

    if (correo === "") {
        errores.push("debes ingresar un correo valido");
    }

    if (carrera === "") {
        errores.push("debes ingresar una carrera Valida");
    }

    if (semestre === "") {
        errores.push("debes ingresar un semestre");
    }

    if (promedio === "") {
        errores.push("debes ingresar un promedio");
    } else if (parseFloat(promedio) < 1 || parseFloat(promedio) > 7) {
        errores.push("El promedio debe estar entre 1.0 y 7.0");
    }

    if (fechaNacimiento === "") {
        errores.push("debes seleccionar una fecha de nacimiento");
    }

    if (errores.length > 0) {

        contenedorErrores.innerHTML = `
        <ul>
            ${errores.map(error => `<li>$ {error} </li>`).join("")}
        </ul>   
    `;

        return;
    }
    
    //crear un objeto
    const alumno = {
        nombre,
        correo,
        carrera,
        semestre,
        promedio,
        fechaNacimiento
    };


    //Guardar en localstorage
    localStorage.setItem(
        "alumno",
        JSON.stringify(alumno)
    );
    
    window.location.href = "perfil.html"

});
