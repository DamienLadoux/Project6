/**
 * ============================================
 * JustStreamIt
 * main.js
 * Point d'entrée de l'application
 * ============================================
 */

"use strict";

/**
 * Catégories fixes.
 */
const CATEGORY_1 = "Mystery";
const CATEGORY_2 = "Crime";

/**
 * Charge le meilleur film
 * ainsi que les films les mieux notés.
 */
async function loadTopRatedMovies() {

    const movies = await getTopRatedMovies();

    displayBestMovie(movies[0]);

    displayCategory(
        "top-rated",
        movies.slice(1)
    );

}

/**
 * Charge une catégorie.
 *
 * @param {string} sectionId
 * @param {string} genre
 */
async function loadCategory(sectionId, genre) {

    const movies = await getMoviesByGenre(genre);

    displayCategory(sectionId, movies);

}

/**
 * Charge la liste des genres.
 */
async function loadGenres() {

    const genres = await getGenres();

    displayGenres(genres);

}

/**
 * Charge une catégorie dynamique.
 *
 * @param {string} genre
 */
async function loadDynamicCategory(genre) {

    const movies = await getMoviesByGenre(genre);

    displayCategory(
        "dynamic-category",
        movies
    );

}

/**
 * Initialise l'application.
 */
async function initializeApplication() {

    try {

        await loadTopRatedMovies();

        await loadCategory(
            "category-1",
            CATEGORY_1
        );

        await loadCategory(
            "category-2",
            CATEGORY_2
        );

        await loadGenres();

        const select =
            document.getElementById("genres");

        if (select.options.length > 0) {

            await loadDynamicCategory(
                select.value
            );

        }

    }

    catch (error) {

        console.error(error);

    }

}

/**
 * Gestion de tous les clics.
 */
document.addEventListener("click", async (event) => {

    /**
     * Bouton Voir plus / Voir moins.
     */
    const toggleButton =
        event.target.closest(".toggle-button");

    if (toggleButton) {

        toggleMovies(toggleButton);

        return;

    }

    /**
     * Carte film.
     */
    const movieCard =
        event.target.closest(".movie-card");

    if (movieCard) {

        await openMovieModal(
            movieCard.dataset.id
        );

        return;

    }

    /**
     * Bouton Détails.
     */
    const detailsButton =
        event.target.closest(".details-button");

    if (detailsButton) {

        const article =
            detailsButton.closest("[data-id]");

        if (article) {

            await openMovieModal(
                article.dataset.id
            );

        }

    }

});

/**
 * Changement de catégorie.
 */
document
    .getElementById("genres")
    .addEventListener("change", async (event) => {

        await loadDynamicCategory(
            event.target.value
        );

    });

/**
 * Responsive.
 */
window.addEventListener("resize", () => {

    refreshResponsiveDisplay();

});

/**
 * Démarrage.
 */
document.addEventListener(
    "DOMContentLoaded",
    initializeApplication
);