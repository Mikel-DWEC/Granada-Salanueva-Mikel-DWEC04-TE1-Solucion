'use strict'

import { obtenerParteResumen } from "./service/open-meteo.service.js";
import { mostrarSpots, mostrarMensajeError, mostrarSpinner } from "./ui/spots.ui.js";
import { crearElemento } from "./utils/dom.util.js";

$(document).ready(function() {

    let spots = [];
    const selectProvincia = document.querySelector("#filtro-provincia");
    const selectNivel     = document.querySelector("#filtro-nivel");
    const selectOla       = document.querySelector("#filtro-ola");
    const selectViento    = document.querySelector("#filtro-viento");
    const btnLimpiar      = document.querySelector("#btn-limpiar");

    // 1. Cargamos los datos de la API al iniciar
    mostrarSpinner();
    buscarPartesMarinos();

    async function buscarPartesMarinos() {

        try {
            const partesMarinos = await obtenerParteResumen();
            if(partesMarinos) {
                spots = partesMarinos;
                cargarProvincias(spots);
                mostrarSpots(spots, "./detalle.html");
            }
        } catch(error) {
            console.log(error);
            mostrarMensajeError();
        }
        
    }

    // 2. Rellenamos dinámicamente el desplegable de provincias sin duplicados
    function cargarProvincias(listaPartes) {
        const provinciasUnicas = [...new Set(listaPartes.map(item => item.spot.provincia))];
        
        provinciasUnicas.forEach(provincia => {
            const option = crearElemento("option", "", provincia);
            option.value = provincia;
            selectProvincia.append(option);
        });
    }

    // 3. Función de filtrado combinado
    function aplicarFiltros() {
        if (spots.length === 0) return;

        const provinciaSel = selectProvincia.value;
        const nivelSel     = selectNivel.value;
        const olaSel       = selectOla.value;
        const vientoSel    = selectViento.value;

        const filtrados = spots.filter(spot => {
            const cumpleProvincia = (provinciaSel === "todas") || (spot.spot.provincia === provinciaSel);
            const cumpleNivel     = (nivelSel === "todos") || (spot.spot.nivel === nivelSel);
            const cumpleViento    = (vientoSel === "todos") || (spot.viento === vientoSel);
            
            let cumpleOla = true;
            if (olaSel === "pequena") cumpleOla = spot.alturaOla < 1;
            else if (olaSel === "media") cumpleOla = spot.alturaOla >= 1 && spot.alturaOla <= 2;
            else if (olaSel === "grande") cumpleOla = spot.alturaOla > 2;

            return cumpleProvincia && cumpleNivel && cumpleViento && cumpleOla;
        });

        mostrarSpots(filtrados, "./detalle.html");
    }

    // 4. Escuchamos cambios en los selects
    [selectProvincia, selectNivel, selectOla, selectViento].forEach(select => {
        select.addEventListener("change", aplicarFiltros);
    });

    // 5. Botón limpiar filtros
    btnLimpiar.addEventListener("click", () => {
        selectProvincia.value = "todas";
        selectNivel.value     = "todos";
        selectOla.value       = "todas";
        selectViento.value    = "todos";
        mostrarSpots(spots, "./detalle.html");
    });

});