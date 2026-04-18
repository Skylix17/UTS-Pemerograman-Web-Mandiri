// require('dotenv').config();
import dotenv from "dotenv";
dotenv.config();

const apiKey = process.env.API_KEY;
console.log(apiKey);

let page = 1;

const API_URL = () => `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&page=${page}`
const API_IMAGE_URL = "https://image.tmdb.org/t/p/w1280"
const API_SEARCH_URL = `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=`

async function getMovies(url) {
    const res = await fetch(url)
    const data = await res.json()
    console.log(data.results) //JANGAN LUPA DIHAPUS
    showMovies(data.results)
}

function updatePage() {
    getMovies(API_URL())
    currentPage.innerHTML = page

    moviesElement.scrollIntoView({
    behavior: "smooth"
    });
}

function nextPage() {
    if (page >= 1) {
        page += 1;
        updatePage()
    }
}

function prevPage() {
    if (page > 1) {
        page -= 1;
        updatePage()
    }
}

next.addEventListener("click", () => {
    nextPage()
})
prev.addEventListener("click", () => {
    prevPage()
})

function showMovies(movies) {
    moviesElement.innerHTML = ''
    movies.forEach(movie => {
        const {title, poster_path, overview, release_date, popularity, vote_average } = movie
        const movieCard = document.createElement("div")
        movieCard.classList.add("movie")

        movieCard.innerHTML = `
        <img src="${API_IMAGE_URL + poster_path}" alt="the movie images">
        <div class="detail">
            <h3>${title}</h3>
            <p>${overview}</p>
        <div>
        `
        moviesElement.appendChild(movieCard)
    })
}

searchForm.addEventListener("submit", (event) => {
    event.preventDefault()
    const searchQuerry = search.value

    if(searchQuerry !== '') {
        getMovies(API_SEARCH_URL + searchQuerry)
        search.value = ''
    }
})

updatePage()

title.addEventListener("click", () => {
    location.reload()
})
