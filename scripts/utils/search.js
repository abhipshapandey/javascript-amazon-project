export function setupSearch() {
  const searchBar = document.querySelector('.search-bar');
  const searchButton = document.querySelector('.search-button');

  if (!searchBar || !searchButton) {
    return;
  }

  function search() {
    const searchTerm = searchBar.value.trim();

    window.location.href = searchTerm
      ? `amazon.html?search=${encodeURIComponent(searchTerm)}`
      : 'amazon.html';
  }

  searchButton.addEventListener('click', search);

  searchBar.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      search();
    }
  });
}