let peliculas = JSON.parse(localStorage.getItem('peliculas')) || [];

let peliculaEditar = null;


const formularioLogin = document.getElementById('formularioLogin');
const formularioPelicula = document.getElementById('formularioPelicula');

const listaPeliculas = document.getElementById('listaPeliculas');

const buscar = document.getElementById('buscar');
const filtroGenero = document.getElementById('filtroGenero');

const seccionLogin = document.getElementById('seccionLogin');
const contenido = document.getElementById('contenido');

const usuarioActivo = document.getElementById('usuarioActivo');

const botonCerrar = document.getElementById('botonCerrar');
const tituloModal = document.getElementById('tituloModal');

const sinResultados = document.getElementById('sinResultados');


function guardarPeliculas() {

    localStorage.setItem(
        'peliculas',
        JSON.stringify(peliculas)
    );

}


function mostrarPeliculas() {

    listaPeliculas.innerHTML = '';

    let textoBusqueda = buscar.value.toLowerCase();
    let generoSeleccionado = filtroGenero.value;

    let resultados = peliculas.filter(function(pelicula) {

        let coincideTexto =
            pelicula.titulo.toLowerCase().includes(textoBusqueda) ||
            pelicula.director.toLowerCase().includes(textoBusqueda);

        let coincideGenero =
            generoSeleccionado === '' ||
            pelicula.genero === generoSeleccionado;

        return coincideTexto && coincideGenero;

    });


    sinResultados.style.display =
        resultados.length === 0 ? 'block' : 'none';


    resultados.forEach(function(pelicula) {

        let indice = peliculas.indexOf(pelicula);

        listaPeliculas.innerHTML += `

            <div class="col-md-6 col-lg-4">

                <div class="card pelicula h-100 shadow-sm">

                    <img
                        src="${pelicula.imagen}"
                        class="card-img-top imagen-pelicula"
                        alt="${pelicula.titulo}"
                    >

                    <div class="card-body">

                        <h5 class="card-title">
                            ${pelicula.titulo}
                        </h5>

                        <p class="mb-1">
                            <strong>Director:</strong>
                            ${pelicula.director}
                        </p>

                        <p class="mb-1">
                            <strong>Género:</strong>
                            ${pelicula.genero}
                        </p>

                        <p class="mb-2">
                            <strong>Año:</strong>
                            ${pelicula.anio}
                        </p>

                        <span class="badge bg-warning text-dark mb-3">
                            ⭐ ${pelicula.calificacion}
                        </span>

                        <div>

                            <button
                                class="btn btn-primary btn-sm"
                                onclick="verDetalles(${indice})"
                            >
                                <i class="bi bi-eye"></i>
                                Ver
                            </button>

                            <button
                                class="btn btn-warning btn-sm"
                                onclick="editarPelicula(${indice})"
                            >
                                <i class="bi bi-pencil"></i>
                                Editar
                            </button>

                            <button
                                class="btn btn-danger btn-sm"
                                onclick="eliminarPelicula(${indice})"
                            >
                                <i class="bi bi-trash"></i>
                                Eliminar
                            </button>

                        </div>

                    </div>

                </div>

            </div>
        `;
    });

}


formularioPelicula.addEventListener('submit', function(event) {

    event.preventDefault();


    let pelicula = {

        titulo: document.getElementById('titulo').value,

        genero: document.getElementById('genero').value,

        director: document.getElementById('director').value,

        anio: document.getElementById('anio').value,

        calificacion:
            document.getElementById('calificacion').value,

        descripcion:
            document.getElementById('descripcion').value,

        imagen:
            document.getElementById('imagen').value

    };


    if (peliculaEditar === null) {

        peliculas.push(pelicula);

    } else {

        peliculas[peliculaEditar] = pelicula;

        peliculaEditar = null;

        tituloModal.innerText = 'Agregar película';

    }


    guardarPeliculas();

    mostrarPeliculas();

    formularioPelicula.reset();


    bootstrap.Modal
        .getInstance(document.getElementById('modalPelicula'))
        .hide();

});


function editarPelicula(indice) {

    let pelicula = peliculas[indice];

    peliculaEditar = indice;

    tituloModal.innerText = 'Editar película';


    document.getElementById('titulo').value =
        pelicula.titulo;

    document.getElementById('genero').value =
        pelicula.genero;

    document.getElementById('director').value =
        pelicula.director;

    document.getElementById('anio').value =
        pelicula.anio;

    document.getElementById('calificacion').value =
        pelicula.calificacion;

    document.getElementById('descripcion').value =
        pelicula.descripcion;

    document.getElementById('imagen').value =
        pelicula.imagen;


    new bootstrap.Modal(
        document.getElementById('modalPelicula')
    ).show();

}


function eliminarPelicula(indice) {

    if (confirm('¿Quieres eliminar esta película?')) {

        peliculas.splice(indice, 1);

        guardarPeliculas();

        mostrarPeliculas();

    }

}


function verDetalles(indice) {

    let pelicula = peliculas[indice];

    document.getElementById('detalleTitulo').innerText =
        pelicula.titulo;

    document.getElementById('detalleDirector').innerText =
        pelicula.director;

    document.getElementById('detalleGenero').innerText =
        pelicula.genero;

    document.getElementById('detalleAnio').innerText =
        pelicula.anio;

    document.getElementById('detalleCalificacion').innerText =
        pelicula.calificacion;

    document.getElementById('detalleDescripcion').innerText =
        pelicula.descripcion;

    document.getElementById('detalleImagen').src =
        pelicula.imagen;


    new bootstrap.Modal(
        document.getElementById('modalDetalles')
    ).show();

}


buscar.addEventListener('input', mostrarPeliculas);

filtroGenero.addEventListener('change', mostrarPeliculas);


formularioLogin.addEventListener('submit', function(event) {

    event.preventDefault();

    let usuario = document.getElementById('usuario').value;

    let contrasena = document.getElementById('contrasena').value;


    if (usuario === 'admin' && contrasena === '1234') {

        seccionLogin.style.display = 'none';

        contenido.style.display = 'block';

        usuarioActivo.innerText = 'Hola, ' + usuario;

        mostrarPeliculas();

    } else {

        alert('Usuario o contraseña incorrectos.');

    }

});


botonCerrar.addEventListener('click', function() {

    seccionLogin.style.display = 'flex';

    contenido.style.display = 'none';

    usuarioActivo.innerText = '';

});


mostrarPeliculas();