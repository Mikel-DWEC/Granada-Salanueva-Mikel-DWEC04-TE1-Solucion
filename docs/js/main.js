'use strict'

import { obtenerParteResumen } from "./service/open-meteo.service.js";
import { mostrarSpots, mostrarMensajeError, mostrarSpinner } from "./ui/spots.ui.js";

$(document).ready(function(){
    
    mostrarSpinner();
    buscarPartesMarinos();

    async function buscarPartesMarinos() {
        try {
            const partesMarinos = await obtenerParteResumen();
            if(partesMarinos) {
                mostrarSpots(partesMarinos);
            }
        } catch(error) {
            console.log(error);
            mostrarMensajeError();
        }
    }
    
});

