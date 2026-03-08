// Contoh fungsi untuk menambahkan game baru ke list secara dinamis
function addGame(title, genre, size, imageUrl) {
    const container = document.querySelector('.grid');
    const newCard = `
        <div class="game-card bg-gray-800 rounded-2xl overflow-hidden border border-gray-700">
            <img src="${imageUrl}" class="w-full h-48 object-cover">
            <div class="p-5">
                <span class="text-xs text-blue-400 font-semibold uppercase">${genre} • ${size}</span>
                <h4 class="text-xl font-bold mt-2">${title}</h4>
                <button class="w-full mt-5 bg-blue-600 py-2 rounded-lg transition font-semibold">Download</button>
            </div>
        </div>
    `;
    container.innerHTML += newCard;
}