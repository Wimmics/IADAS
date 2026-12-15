// Animation typewriter pour le logo subtitle
document.addEventListener('DOMContentLoaded', function() {
    const subtitle = document.getElementById('logoSubtitle');
    if (!subtitle) return;
    
    const fullText = "IA-CAD: Using artificial intelligence to better detect and prevent unhealthy eating attitudes and behaviors in sport";
    let currentIndex = 0;
    
    // Ajouter la classe typewriter pour l'effet de curseur
    subtitle.classList.add('typewriter');
    
    // Fonction typewriter
    function typeWriter() {
        if (currentIndex < fullText.length) {
            subtitle.textContent = fullText.substring(0, currentIndex + 1);
            currentIndex++;
            setTimeout(typeWriter, 3000 / fullText.length); // 3 secondes au total
        } else {
            // Animation terminée, supprimer le curseur clignotant
            subtitle.classList.remove('typewriter');
        }
    }
    
    // Démarrer l'animation après un petit délai
    setTimeout(typeWriter, 500);
});