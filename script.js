const accessKey = 'A349TZbozQIYFk8Z9wUpp2-Y8_ifwcHymU27XcaN4tQ'; // todo: use .env file for keys
const searchForm = document.querySelector('form');
const searchInput = document.querySelector('.search-input');
const imagesContainer = document.querySelector('.images-container');

//Function to fetch images using Unsplash API
const fetchImages = async (query) => {
    imagesContainer.innerHTML = '';
    const url = `https://api.unsplash.com/search/photos?query=${query}&per_page=30&client_id=${accessKey}`;

    const response = await fetch(url);
    const data = await response.json();

    // console.log(data);

    data.results.forEach(photo => {
    const imageElement = document.createElement('div');
    imageElement.classList.add('imageDiv');

    const img = document.createElement('img');
    img.src = photo.urls.regular;

    const downloadBtn = document.createElement('button');
    downloadBtn.innerText = 'Download';
    downloadBtn.classList.add('download-btn');

    downloadBtn.addEventListener('click', () => {
        downloadImage(photo.urls.full);
    });

    imageElement.appendChild(img);
    imageElement.appendChild(downloadBtn);
    imagesContainer.appendChild(imageElement);
});

}


//adding Event Listner to search form
searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const inputText = searchInput.value.trim();
    if(inputText !== ''){
        fetchImages(inputText);
    } else {
        imagesContainer.innerHTML = `<h2>Please enter a search query</h2>`
    }
});
async function downloadImage(url) {
    const response = await fetch(url);
    const blob = await response.blob();
    const blobURL = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = blobURL;
    a.download = 'image.jpg';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);

    URL.revokeObjectURL(blobURL);
}
