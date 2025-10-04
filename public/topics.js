document.addEventListener('DOMContentLoaded', () => {
    const topicsContainer = document.getElementById('topics-container');

    fetch('/topics')
        .then(response => response.json())
        .then(topics => {
            if (topics.length === 0) {
                topicsContainer.innerHTML = '<p>No topics found. Submit an article to start a new topic!</p>';
                return;
            }

            const topicsList = document.createElement('div');
            topicsList.classList.add('topics-grid');

            topics.forEach(topic => {
                const topicCard = document.createElement('a');
                topicCard.classList.add('topic-card');
                // We encode the topic to make it safe for a URL (e.g., handle spaces)
                topicCard.href = `/topic/${encodeURIComponent(topic)}`;
                topicCard.textContent = topic;
                topicsList.appendChild(topicCard);
            });

            topicsContainer.appendChild(topicsList);
        })
        .catch(error => {
            console.error('Error fetching topics:', error);
            topicsContainer.innerHTML = '<p>Error loading topics.</p>';
        });
});