const maDiv = document.createElement('div');
maDiv.id = 'maDiv';
document.body.appendChild(maDiv);

const monParagraphe = document.createElement('p');
monParagraphe.className = 'monParagraphe';
monParagraphe.textContent = 'Ceci est un paragraphe';
maDiv.appendChild(monParagraphe);

monParagraphe.textContent = 'Le texte a été modifié';

monParagraphe.style.backgroundColor = 'lightblue';
monParagraphe.style.textAlign = 'center';
monParagraphe.style.padding = '15px';
monParagraphe.style.borderRadius = '5px';

const titre = document.createElement('h1');
titre.textContent = 'Cliquez sur cette zone';
maDiv.insertBefore(titre, monParagraphe);

maDiv.addEventListener('click', function() {
    monParagraphe.textContent = 'Un clic a été détecté';
    monParagraphe.style.backgroundColor = '#ffcccb';
    monParagraphe.style.transition = 'all 0.3s';
});