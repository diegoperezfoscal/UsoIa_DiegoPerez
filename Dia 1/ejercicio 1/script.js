const API_URL = 'https://rickandmortyapi.com/api/character';
const searchInput = document.getElementById('searchInput');
const searchButton = document.getElementById('searchButton');
const resultsContainer = document.getElementById('results');
const loadingElement = document.getElementById('loading');

// Función para obtener personajes
async function fetchCharacters(searchTerm = '') {
    try {
        showLoading(true);
        
        let url = API_URL;
        if (searchTerm) {
            url += `?name=${searchTerm}`;
        }
        
        const response = await fetch(url);
        const data = await response.json();
        
        showLoading(false);
        
        if (data.results) {
            displayCharacters(data.results);
        } else {
            showNoResults();
        }
    } catch (error) {
        showLoading(false);
        console.error('Error al obtener personajes:', error);
        showNoResults();
    }
}

// Función para mostrar los personajes
function displayCharacters(characters) {
    resultsContainer.innerHTML = '';
    
    characters.forEach(character => {
        const card = createCharacterCard(character);
        resultsContainer.appendChild(card);
    });
}

// Función para crear una tarjeta de personaje
function createCharacterCard(character) {
    const card = document.createElement('div');
    card.className = 'character-card';
    
    card.innerHTML = `
        <img src="${character.image}" alt="${character.name}" class="character-image">
        <div class="character-info">
            <div class="character-name">${character.name}</div>
            <div class="character-status">Estado: ${character.status}</div>
        </div>
    `;
    
    return card;
}

// Función para mostrar/ocultar loading
function showLoading(show) {
    loadingElement.style.display = show ? 'block' : 'none';
    resultsContainer.style.display = show ? 'none' : 'grid';
}

// Función para mostrar mensaje cuando no hay resultados
function showNoResults() {
    resultsContainer.innerHTML = '<div class="no-results">No se encontraron personajes</div>';
}

// Event Listeners
searchButton.addEventListener('click', () => {
    const searchTerm = searchInput.value.trim();
    fetchCharacters(searchTerm);
});

searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const searchTerm = searchInput.value.trim();
        fetchCharacters(searchTerm);
    }
});

// Cargar personajes al inicio
fetchCharacters();