'use strict'

import { Spot } from "../models/spot.model.js";


const spotsJson = `[
    {
        "id": "la-zurriola",
        "nombre": "La Zurriola (San Sebastian)",
        "provincia": "Gipuzkoa",
        "nivel": "Intermedio",
        "descripcion": "Playa urbana muy activa con olas constantes durante todo el año.",
        "latitud": 43.3264,
        "longitud": -1.9744,
        "orientacionMar": 335
    },
    {
        "id": "zarautz",
        "nombre": "Zarautz",
        "provincia": "Gipuzkoa",
        "nivel": "Todos los niveles",
        "descripcion": "La playa más larga del País Vasco, ideal tanto para escuelas como para surfistas experimentados.",
        "latitud": 43.2872,
        "longitud": -2.1648,
        "orientacionMar": 350
    },
    {
        "id": "roca-puta",
        "nombre": "Roca Puta (Getaria)",
        "provincia": "Gipuzkoa",
        "nivel": "Experto",
        "descripcion": "Ola de derecha de clase mundial sobre fondo de roca que despierta con marejadas grandes del noroeste.",
        "latitud": 43.3075,
        "longitud": -2.2167,
        "orientacionMar": 345
    },
    {
        "id": "mundaka",
        "nombre": "Mundaka",
        "provincia": "Bizkaia",
        "nivel": "Avanzado",
        "descripcion": "Famosa mundialmente por su perfecta ola de izquierda que rompe sobre una barra de arena.",
        "latitud": 43.4072,
        "longitud": -2.6978,
        "orientacionMar": 15
    },
    {
        "id": "bakio",
        "nombre": "Bakio",
        "provincia": "Bizkaia",
        "nivel": "Todos los niveles",
        "descripcion": "Spot muy consistente que aguanta bien diferentes tamaños de ola y direcciones de viento.",
        "latitud": 43.4292,
        "longitud": -2.8028,
        "orientacionMar": 0
    },
    {
        "id": "sopela",
        "nombre": "Sopela (Playa de Arrietara)",
        "provincia": "Bizkaia",
        "nivel": "Intermedio",
        "descripcion": "Uno de los epicentros del surf vizcaíno, con varios picos de roca y arena.",
        "latitud": 43.3914,
        "longitud": -2.9961,
        "orientacionMar": 325
    },
    {
        "id": "menakoz",
        "nombre": "Meñakoz (Barrika)",
        "provincia": "Bizkaia",
        "nivel": "Experto",
        "descripcion": "Un santuario de olas grandes. Solo para surfistas muy experimentados debido a su fondo de roca y fuerza.",
        "latitud": 43.3986,
        "longitud": -3.0078,
        "orientacionMar": 320
    },
    {   "id": "hendaya",
        "nombre": "Hendaya",
        "provincia": "Iparralde (Francia)",
        "nivel": "Todos los niveles",
        "descripcion": "Extenso arenal protegido ideal para iniciación y longboard cuando el mar está muy grande en el resto de la costa.",
        "latitud": 43.3742,
        "longitud": -1.7764,
        "orientacionMar": 330
    },
    {
        "id": "biarritz",
        "nombre": "Côte des Basques (Biarritz)",
        "provincia": "Iparralde (Francia)",
        "nivel": "Todos los niveles",
        "descripcion": "Cuna del surf europeo. Playa icónica rodeada de acantilados con olas largas y suaves, ideal en marea baja y media.",
        "latitud": 43.4783,
        "longitud": -1.5664,
        "orientacionMar": 300
    },
    {
        "id": "hossegor",
        "nombre": "La Gravière (Hossegor)",
        "provincia": "Las Landas (Francia)",
        "nivel": "Experto",
        "descripcion": "Considerado uno de los mejores beach breaks del mundo, famoso por sus tubos potentes y rápidos cerca de la orilla.",
        "latitud": 43.6653,
        "longitud": -1.4425,
        "orientacionMar": 285
    },
    {
        "id": "nazare",
        "nombre": "Nazaré",
        "provincia": "Leiria (Portugal)",
        "nivel": "Experto",
        "descripcion": "Meca mundial del surf de olas gigantes gracias al cañón submarino de Nazaré, que amplifica el tamaño del oleaje.",
        "latitud": 39.6012,
        "longitud": -9.0710,
        "orientacionMar": 270
    },
    {
        "id": "pipeline",
        "nombre": "Banzai Pipeline (Oahu)",
        "provincia": "Hawái (EE. UU.)",
        "nivel": "Experto",
        "descripcion": "La ola más famosa del mundo. Rompe con extrema potencia y tubos perfectos sobre un arrecife de coral poco profundo en la costa norte de Oahu.",
        "latitud": 21.6640,
        "longitud": -158.0539,
        "orientacionMar": 315
    },
    {
        "id": "mavericks",
        "nombre": "Mavericks (Half Moon Bay)",
        "provincia": "California (EE. UU.)",
        "nivel": "Experto",
        "descripcion": "Icónica ola gigante de aguas gélidas al norte de California, generada por una formación rocosa submarina que levanta muros de agua masivos en invierno.",
        "latitud": 37.4957,
        "longitud": -122.4967,
        "orientacionMar": 270
    },
    {
        "id": "uluwatu",
        "nombre": "Uluwatu (Bali)",
        "provincia": "Bali (Indonesia)",
        "nivel": "Avanzado",
        "descripcion": "El templo del surf en Indonesia. Una ola de izquierda larga, rápida y con múltiples secciones que rompe sobre arrecife bajo un acantilado.",
        "latitud": -8.8149,
        "longitud": 115.0884,
        "orientacionMar": 225
    },
    {
        "id": "teahupoo",
        "nombre": "Teahupo'o (Tahití)",
        "provincia": "Polinesia Francesa (Oceanía)",
        "nivel": "Experto",
        "descripcion": "Famosa por tener la ola más pesada y gruesa del planeta, rompiendo con fuerza extrema sobre un arrecife de coral muy superficial.",
        "latitud": -17.8669,
        "longitud": -149.2533,
        "orientacionMar": 210
    }

]`;

const spots = JSON.parse(spotsJson);

export const SPOTS_BD = spots.map(elemento => {
    return new Spot(elemento);
});