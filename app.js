const keyApi = '-0KgsKbtfR5_1KoORy2f57-gdJR-H2Qs5dM-ausRQTw';

const form = document.querySelector('form');
const input = document.querySelector('#search-input');
const searchResults = document.querySelector('.search-results');
const showMoreBtn = document.querySelector('#show-more');
const body = document.querySelector('body');
const h1 = document.querySelector('h1');
let inputData = '';
let page = 1;


async function searchImages() {
    inputData = input.value;
    const url = `https://api.unsplash.com/search/photos?page=${page}&query=${inputData}&client_id=${keyApi}`
    const response = await fetch(url);
    const data = await response.json();
    if (page == 1) {
        searchResults.innerHTML = '';
    }

    const results = data.results;

    results.map((result) => {
        const imageWrapper = document.createElement('div');
        imageWrapper.classList.add('search-ans');

        const image = document.createElement('img');
        image.src = result.urls.small;
        image.alt = result.alt_description;

        const imageLink = document.createElement('a');
        imageLink.href = result.links.html;
        imageLink.target = '_blank';
        imageLink.textContent = result.alt_description;

        imageWrapper.appendChild(image);
        imageWrapper.appendChild(imageLink);
        searchResults.appendChild(imageWrapper);

    });

    page++;

    console.log(page);

    if (page > 1) {
        showMoreBtn.style.display = "block";
        body.style.background = 'none'
        h1.style.color = 'black'
    }

};

form.addEventListener('submit', (event) => {
    event.preventDefault();
    page = 1;
    searchImages()

});

showMoreBtn.addEventListener('click', ()=>{
    searchImages();
});