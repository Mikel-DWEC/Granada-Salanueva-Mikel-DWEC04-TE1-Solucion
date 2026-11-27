'use strict'
import { crearElemento } from "../utils/dom.util.js";
import { mostrarSpots } from "./spots.ui.js";

var selectorProvincia = document.querySelector("#filtro-provincia");
var selectorNivel = document.querySelector("#filtro-nivel");
var selectorOla = document.querySelector("#filtro-ola");
var selectorViento = document.querySelector("#filtro-viento");
var btnLimpiar = document.querySelector("#btn-limpiar");
var filtros = [selectorProvincia, selectorNivel, selectorOla, selectorViento];

export function cargarProvincias(spots) {
    let provincias = [];
    for(let i = 0; i < spots.length; i++) {
        let provinciaActual = spots[i].spot.provincia;

        let existe = provincias.find(prov => prov === provinciaActual);
        if(!existe) {
            provincias.push(provinciaActual);
        }
    }

    provincias.forEach(provincia => {
        let elementoOption = crearElemento("option", "", provincia);
        elementoOption.value = provincia;
        selectorProvincia.append(elementoOption);
    })
}

export function aplicarFiltros(spots) {
    if(spots.length === 0) {
        return;
    }

    let provinciaSeleccionada = selectorProvincia.value;
    let nivelSeleccionado = selectorNivel.value;
    let olaSeleccionada = selectorOla.value;
    let vientoSeleccionado = selectorViento.value;

    const spotsFiltrados = spots.filter(spot => {
        let provinciaOk = (provinciaSeleccionada === "todas" || provinciaSeleccionada === spot.spot.provincia);
        let nivelOk = (nivelSeleccionado === "todos" || nivelSeleccionado === spot.spot.nivel);
        let vientoOk = (vientoSeleccionado === "todos" || vientoSeleccionado == spot.viento);
        let olaOk = true;
        if(olaSeleccionada === "pequena") {
            olaOk = spot.alturaOla < 1;
        } else if(olaSeleccionada === "media") {
            olaOk = spot.alturaOla >= 1 && spot.alturaOla <= 2;
        } else if(olaSeleccionada === "grande") {
            olaOk = spot.alturaOla > 2;
        }

        return provinciaOk && nivelOk && olaOk &&vientoOk;
    })

    mostrarSpots(spotsFiltrados, "./detalle.html");
}

export function inicializarEventosFiltros(spots) {
    
    filtros.forEach(filtro => {
        filtro.addEventListener("change", () => aplicarFiltros(spots));
    })

    btnLimpiar.addEventListener("click", () => {
        selectorProvincia.value = "todas";
        selectorNivel.value     = "todos";
        selectorOla.value       = "todas";
        selectorViento.value    = "todos";
        mostrarSpots(spots, "./detalle.html");
    });

}
