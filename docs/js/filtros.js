'use strict'

import { obtenerParteResumen } from "./service/open-meteo.service.js";
import { mostrarSpots, mostrarMensajeError, mostrarSpinner } from "./ui/spots.ui.js";
import { crearElemento } from "./utils/dom.util.js";
import { cargarProvincias, inicializarEventosFiltros} from "./ui/filtros.ui.js";

$(document).ready(function() {

    var spots = [];

    mostrarSpinner();
    buscarPartesMarinos();

    async function buscarPartesMarinos() {

        try {
            const partesMarinos = await obtenerParteResumen();
            if(partesMarinos) {
                spots = partesMarinos;
                //cargarProvincias(spots);
                cargarProvincias(spots);
                mostrarSpots(spots, "./detalle.html");
                inicializarEventosFiltros(spots);
            }
        } catch(error) {
            console.log(error);
            mostrarMensajeError();
        }
        
    }
    
});