document.addEventListener("DOMContentLoaded", function() {
    console.log("O documento está pronto! scripts index");

    document.getElementById('sim').addEventListener('click', function() {
        alert('Ótimo! Você gosta da Anitta!');
    });

    document.getElementById('nao').addEventListener('click', function() {
        window.location.href = 'https://pt.wikipedia.org/wiki/Anitta';
    });

    document.getElementById('video-btn').addEventListener('click', function() {
        window.open('https://www.youtube.com/watch?v=JDIsKE3EeUc', '_blank');
    });
});