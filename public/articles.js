document.addEventListener('DOMContentLoaded', () => {
    const articlesContainer = document.getElementById('articles-container');

    // Fetch articles from our back-end API endpoint
    fetch('/articles')
        .then(response => response.json())
        .then(articles => {
            if (articles.length === 0) {
                articlesContainer.innerHTML = '<p>No articles have been submitted yet.</p>';
                return;
            }

            // For each article, create an HTML card and add it to the page
            articles.forEach(article => {
                const articleElement = document.createElement('div');
                articleElement.classList.add('article-card');

                articleElement.innerHTML = `
                    <h3>${article.topic}</h3>
                    <p><strong>Stance:</strong> ${article.stance}</p>
                    <a href="${article.link}" target="_blank" rel="noopener noreferrer">Read Article</a>
                `;

                articlesContainer.appendChild(articleElement);
            });
        })
        .catch(error => {
            console.error('Error fetching articles:', error);
            articlesContainer.innerHTML = '<p>Sorry, there was an error loading the articles.</p>';
        });
});