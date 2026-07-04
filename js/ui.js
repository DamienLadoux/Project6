/**
 * ============================================
 * JustStreamIt
 * ui.js
 * Gestion de l'affichage
 * ============================================
 */

"use strict";

/**
 * Nombre de films visibles selon la taille de l'écran.
 */
const MOBILE_VISIBLE = 2;
const TABLET_VISIBLE = 4;
const DESKTOP_VISIBLE = 6;

/**
 * Templates HTML.
 */
const movieCardTemplate = document.getElementById("movie-card-template");
const bestMovieTemplate = document.getElementById("best-movie-template");

/**
 * Retourne le nombre de films visibles.
 *
 * @returns {number}
 */
function getVisibleMoviesCount() {

    if (window.innerWidth >= 1024) {
        return DESKTOP_VISIBLE;
    }

    if (window.innerWidth >= 768) {
        return TABLET_VISIBLE;
    }

    return MOBILE_VISIBLE;

}

/**
 * Ajoute une image de secours.
 *
 * @param {HTMLImageElement} image
 */
function setFallbackImage(image) {

    image.onerror = () => {

        image.onerror = null;

        image.src = "assets/images/no-image.jpg";

    };

}

/**
 * Crée une carte film à partir du template.
 *
 * @param {Object} movie
 * @returns {DocumentFragment}
 */
function createMovieCard(movie) {

    const fragment = movieCardTemplate.content.cloneNode(true);

    const article = fragment.querySelector(".movie-card");

    article.dataset.id = movie.id;

    const image = fragment.querySelector(".movie-image");

    image.src = movie.image_url;
    image.alt = movie.title;

    setFallbackImage(image);

    return fragment;

}

/**
 * Affiche le meilleur film.
 *
 * @param {Object} movie
 */
function displayBestMovie(movie) {

    const section = document.getElementById("best-movie");

    section.replaceChildren();

    const title = document.createElement("h2");

    title.textContent = "Meilleur film";

    section.appendChild(title);

    const fragment = bestMovieTemplate.content.cloneNode(true);

    const article = fragment.querySelector(".best-movie");

    article.dataset.id = movie.id;

    const image = fragment.querySelector(".best-movie-image");

    image.src = movie.image_url;
    image.alt = movie.title;

    setFallbackImage(image);

    fragment
        .querySelector(".best-movie-title")
        .textContent = movie.title;

    fragment
        .querySelector(".best-movie-description")
        .textContent =
            movie.description ||
            movie.long_description ||
            "";

    section.appendChild(fragment);

}

/**
 * Crée le bouton Voir plus / Voir moins.
 *
 * @returns {HTMLButtonElement}
 */
function createToggleButton() {

    const button = document.createElement("button");

    button.classList.add("toggle-button");

    button.dataset.expanded = "false";

    button.textContent = "Voir plus";

    return button;

}
/**
 * Affiche une catégorie.
 *
 * @param {string} sectionId
 * @param {Array} movies
 */
function displayCategory(sectionId, movies) {

    const section = document.getElementById(sectionId);

    const container = section.querySelector(".movies-container");

    container.replaceChildren();

    const visibleMovies = getVisibleMoviesCount();

    movies.forEach((movie, index) => {

        const card = createMovieCard(movie);

        const article = card.querySelector(".movie-card");

        if (index >= visibleMovies) {

            article.classList.add("hidden-movie");

        }

        container.appendChild(card);

    });

    let button = section.querySelector(".toggle-button");

    if (!button) {

        button = createToggleButton();

        section.appendChild(button);

    }

    if (movies.length <= visibleMovies) {

        button.style.display = "none";

    }

    else {

        button.style.display = "block";

        button.dataset.expanded = "false";

        button.textContent = "Voir plus";

    }

}


/**
 * Remplit la liste des genres.
 *
 * @param {Array} genres
 */
function displayGenres(genres) {

    const select = document.getElementById("genres");

    select.replaceChildren();

    genres.forEach((genre) => {

        const option = document.createElement("option");

        option.value = genre.name;

        option.textContent = genre.name;

        select.appendChild(option);

    });

}


/**
 * Affiche tous les films.
 *
 * @param {HTMLElement} section
 */
function showMore(section) {

    section
        .querySelectorAll(".hidden-movie")
        .forEach((card) => {

            card.classList.remove("hidden-movie");

        });

    const button = section.querySelector(".toggle-button");

    button.dataset.expanded = "true";

    button.textContent = "Voir moins";

}


/**
 * Masque les films supplémentaires.
 *
 * @param {HTMLElement} section
 */
function showLess(section) {

    const visibleMovies = getVisibleMoviesCount();

    const cards = section.querySelectorAll(".movie-card");

    cards.forEach((card, index) => {

        if (index >= visibleMovies) {

            card.classList.add("hidden-movie");

        }

        else {

            card.classList.remove("hidden-movie");

        }

    });

    const button = section.querySelector(".toggle-button");

    if (cards.length <= visibleMovies) {

        button.style.display = "none";

    }

    else {

        button.style.display = "block";

        button.dataset.expanded = "false";

        button.textContent = "Voir plus";

    }

}


/**
 * Gère le bouton
 * Voir plus / Voir moins.
 *
 * @param {HTMLButtonElement} button
 */
function toggleMovies(button) {

    const section = button.closest("section");

    if (button.dataset.expanded === "true") {

        showLess(section);

    }

    else {

        showMore(section);

    }

}


/**
 * Réadapte automatiquement l'affichage
 * lors du redimensionnement de la fenêtre.
 */
function refreshResponsiveDisplay() {

    document
        .querySelectorAll("section")
        .forEach((section) => {

            const container = section.querySelector(".movies-container");

            if (!container) {

                return;

            }

            const button = section.querySelector(".toggle-button");

            if (!button) {

                return;

            }

            if (button.dataset.expanded === "false") {

                showLess(section);

            }

        });

}