function agregarEstudiante(lista,nombre){
    lista.push(nombre);
}

function totalEstudiantes(lista){
    return lista.length;
}

function porcentajeAsistencia(asistieron,total){
    return (asistieron/total)*100;
}

function mostrarLista(lista){
    for(let e of lista){
        console.log("Asistió:",e);
    }
}

function reporteAsistencia(lista,totalCurso){
    mostrarLista(lista);
    let asistieron = totalEstudiantes(lista);
    console.log("Asistieron:",asistieron);
    console.log("Porcentaje:",porcentajeAsistencia(asistieron,totalCurso)+"%");
}

let presentes = [];

agregarEstudiante(presentes,"Ana");
agregarEstudiante(presentes,"Luis");
agregarEstudiante(presentes,"Carlos");

reporteAsistencia(presentes,5);