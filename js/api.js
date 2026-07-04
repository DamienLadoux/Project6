/**
 * ============================================
 * JustStreamIt
 * api.js
 * Gestion des requêtes vers OCMovies API
 * ============================================
 */

"use strict";

/**
 * Adresse de base de l'API.
 * @constant {string}
 */
const BASE_URL = "http://localhost:8000/api/v1";

/**
 * Nombre de films affichés par catégorie.
 * @constant {number}
 */
const MOVIES_PER_CATEGORY = 6;

/**
 * Effectue une requête HTTP.
 *
 * @param {string} endpoint
 * @returns {Promise<Object>}
 */
async function fetchData(endpoint) {

    try {

        const response = await fetch(`${BASE_URL}${endpoint}`);

        if (!response.ok) {
            throw new Error(`Erreur HTTP : ${response.status}`);
        }

        return await response.json();

    }

    catch (error) {

        console.error("Erreur API :", error);

        throw error;

    }

}

/**
 * Retourne les meilleurs films.
 *
 * On récupère 7 films :
 * - le premier = meilleur film
 * - les 6 suivants = section "Films les mieux notés"
 *
 * @returns {Promise<Array>}
 */
async function getTopRatedMovies() {

    const data = await fetchData(
        `/titles/?sort_by=-imdb_score&page_size=${MOVIES_PER_CATEGORY + 1}`
    );

    return data.results;

}

/**
 * Retourne les meilleurs films d'un genre.
 *
 * @param {string} genre
 * @returns {Promise<Array>}
 */
async function getMoviesByGenre(genre) {

    const data = await fetchData(
        `/titles/?genre=${genre}&sort_by=-imdb_score&page_size=${MOVIES_PER_CATEGORY}`
    );

    return data.results;

}

/**
 * Retourne toutes les catégories disponibles.
 *
 * @returns {Promise<Array>}
 */
async function getGenres() {

    const data = await fetchData("/genres/");

    return data.results;

}

/**
 * Retourne le détail complet d'un film.
 *
 * @param {number|string} movieId
 * @returns {Promise<Object>}
 */
async function getMovieDetails(movieId) {

    return await fetchData(`/titles/${movieId}`);

}