/**
 * ============================================
 * JustStreamIt
 * modal.js
 * Gestion de la fenêtre modale
 * ============================================
 */

"use strict";

/**
 * Eléments de la modale.
 */
const modal = document.getElementById("movie-modal");

const closeButton = document.getElementById("close-modal");

const closeButtonBottom = document.getElementById("close-modal-bottom");

/**
 * Références des éléments de la modale.
 */
const modalElements = {

    title: document.getElementById("modal-title"),
    image: document.getElementById("modal-image"),
    date: document.getElementById("modal-date"),
    genres: document.getElementById("modal-genres"),
    rated: document.getElementById("modal-rated"),
    score: document.getElementById("modal-score"),
    duration: document.getElementById("modal-duration"),
    country: document.getElementById("modal-country"),
    director: document.getElementById("modal-director"),
    actors: document.getElementById("modal-actors"),
    income: document.getElementById("modal-income"),
    description: document.getElementById("modal-description")

};

/**
 * Ferme la modale.
 */
function closeModal() {

    modal.close();

}

/**
 * Retourne une valeur ou "Non renseigné".
 *
 * @param {*} value
 * @returns {string}
 */
function formatValue(value) {

    if (
        value === null ||
        value === undefined ||
        value === ""
    ) {

        return "Non renseigné";

    }

    return value;

}

/**
 * Formate un tableau.
 *
 * @param {Array} values
 * @returns {string}
 */
function formatArray(values) {

    if (!values || values.length === 0) {

        return "Non renseigné";

    }

    return values.join(", ");

}

/**
 * Définit une image de secours.
 *
 * @param {HTMLImageElement} image
 */
function setModalFallbackImage(image) {

    image.onerror = () => {

        image.onerror = null;

        image.src = "assets/images/no-image.jpg";

    };

}

/**
 * Remplit la modale avec les informations du film.
 *
 * @param {Object} movie
 */
function fillModal(movie) {

    modalElements.title.textContent =
        formatValue(movie.title);

    modalElements.image.src =
        movie.image_url;

    modalElements.image.alt =
        movie.title;

    setModalFallbackImage(
        modalElements.image
    );

    modalElements.date.textContent =
        formatValue(movie.date_published);

    modalElements.genres.textContent =
        formatArray(movie.genres);

    modalElements.rated.textContent =
        formatValue(movie.rated);

    modalElements.score.textContent =
        formatValue(movie.imdb_score);

    modalElements.duration.textContent =
        movie.duration
            ? `${movie.duration} min`
            : "Non renseigné";

    modalElements.country.textContent =
        formatArray(movie.countries);

    modalElements.director.textContent =
        formatArray(movie.directors);

    modalElements.actors.textContent =
        formatArray(movie.actors);

    modalElements.income.textContent =
        formatValue(movie.worldwide_gross_income);

    modalElements.description.textContent =
        formatValue(movie.long_description);

}

/**
 * Ouvre la modale.
 *
 * @param {number|string} movieId
 */
async function openMovieModal(movieId) {

    try {

        const movie =
            await getMovieDetails(movieId);

        fillModal(movie);

        modal.showModal();

    }

    catch (error) {

        console.error(
            "Erreur lors du chargement du film :",
            error
        );

    }

}

/**
 * Fermeture via la croix.
 */
closeButton.addEventListener(
    "click",
    closeModal
);

/**
 * Fermeture via le bouton.
 */
closeButtonBottom.addEventListener(
    "click",
    closeModal
);

/**
 * Ferme la modale lorsqu'on clique
 * en dehors de son contenu.
 */
modal.addEventListener(
    "click",
    (event) => {

        const rect =
            modal.getBoundingClientRect();

        const inside =

            event.clientX >= rect.left &&
            event.clientX <= rect.right &&
            event.clientY >= rect.top &&
            event.clientY <= rect.bottom;

        if (!inside) {

            closeModal();

        }

    }
);