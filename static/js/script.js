const regexVirgule = /,/; // Expression régulière pour rechercher une virgule
initialiserFormulaire()

function toggleSearchBar() {
    const searchBar = document.getElementById('search-bar');
    if (searchBar.style.display === 'none') {
        searchBar.style.display = 'block';
    } else {
        searchBar.style.display = 'none';
    }
}

function initialiserFormulaire() {
    const formulaire = document.getElementById('Miseenadoption');
    formulaire.addEventListener('submit', (event) => {
        if(!Soumettre()) {
            validerFormulaire()
            event.preventDefault(); // Empêche le formulaire de se soumettre par défaut
        }
    });
    const resetButton = document.getElementById('reset-button');
    const inputs = formulaire.querySelectorAll('input[type="text"], textarea');
    const errors = formulaire.querySelectorAll('.error');
    resetButton.addEventListener('click', function() {
        inputs.forEach(input => {
            input.value = '';
        });
        errors.forEach(error => {
            error.textContent = ''; // Réinitialise le texte de chaque message d'erreur à une chaîne vide
        });
    });
}

function validerFormulaire() {
    document.getElementById('nom').addEventListener('input', validerNom);
    document.getElementById('espece').addEventListener('input', validerEspece);
    document.getElementById('race').addEventListener('input', validerRace);
    document.getElementById('age').addEventListener('input', validerAge);
    document.getElementById('description').addEventListener('input', validerDescription);
    document.getElementById('email').addEventListener('input', validerCourriel);
    document.getElementById('adresse').addEventListener('input', validerAdresse);
    document.getElementById('ville').addEventListener('input', validerVille);
    document.getElementById('cp').addEventListener('input', validerCp);

}

function Soumettre()
{
    return validerNom() && validerEspece() && validerRace()
        && validerAge() && validerDescription()
        && validerCourriel() && validerAdresse()
        && validerVille() && validerCp()
}


function validerNom() {
    const nomSelect = document.getElementById('nom');
    const erreurNom = document.getElementById('nomError');
    let valide;
    if (nomSelect.value === "") {
        erreurNom.textContent = "Veuillez saisir le nom de l'animal avant de le soumettre en adoption.";
        erreurNom.style.display = 'block';
    }
    else if (regexVirgule.test(nomSelect.value)) {
        erreurNom.textContent = "Le nom de l'animal ne peut pas contenir une virgule.";
        erreurNom.style.display = 'block';
        valide = false;
    } else if (nomSelect.value.length < 3 || nomSelect.value.length > 20) {
        erreurNom.textContent = "Le nom de l'animal doit avoir entre 3 et 20 caractères.";
        erreurNom.style.display = 'block';
        valide = false;
    } else {
        erreurNom.style.display = 'none';
        erreurNom.textContent = '';
        valide = true;
    }
    return valide;
}

function validerRace() {
    const raceSelect = document.getElementById('race');
    const erreurRace = document.getElementById('raceError');
    let valide;
    if (raceSelect.value === "") {
        erreurRace.textContent = "Veuillez saisir la race de l'animal avant de le soumettre en adoption.";
        erreurRace.style.display = 'block';
    }
    else if (regexVirgule.test(raceSelect.value)) {
        erreurRace.textContent = "La race de l'animal ne peut pas contenir une virgule.";
        erreurRace.style.display = 'block';
        valide = false;
    } else {
        erreurRace.style.display = 'none';
        erreurRace.textContent = '';
        valide = true;
    }
    return valide;
}

function validerEspece() {
    const especeSelect = document.getElementById('espece');
    const erreurEspece = document.getElementById('especeError');
    let valide;
    if (especeSelect.value === "") {
        erreurEspece.textContent = "Veuillez saisir l'espèce de l'animal avant de le soumettre en adoption.";
        erreurEspece.style.display = 'block';
    }
    else if (regexVirgule.test(especeSelect.value)) {
        erreurEspece.textContent = "L'espèce de l'animal ne peut pas contenir une virgule.";
        erreurEspece.style.display = 'block';
        valide = false;
    } else {
        erreurEspece.style.display = 'none';
        erreurEspece.textContent = '';
        valide = true;
    }
    return valide;
}

function validerAge() {
    const ageSelect = document.getElementById('age');
    const erreurAge = document.getElementById('ageError');
    let valide;
    if (ageSelect.value === "") {
        erreurAge.textContent = "Veuillez saisir l'age de l'animal avant de le soumettre en adoption.";
        erreurAge.style.display = 'block';
    }
    else if (regexVirgule.test(ageSelect.value)) {
        erreurAge.textContent = "L'age de l'animal ne peut pas contenir une virgule.";
        erreurAge.style.display = 'block';
        valide = false;
    } else if (isNaN(parseInt(ageSelect.value)) || parseInt(ageSelect.value) < 0 || parseInt(ageSelect.value) > 30) {
        erreurAge.textContent = "L'âge doit être une valeur numérique entre 0 et 30";
        erreurAge.style.display = 'block';
        valide = false;
    } else {
        erreurAge.style.display = 'none';
        erreurAge.textContent = '';
        valide = true;
    }
    return valide;
}

function validerDescription() {
    const descriptionSelect = document.getElementById('description');
    const erreurDescription = document.getElementById('descriptionError');
    let valide;
    if (descriptionSelect.value === "") {
        erreurDescription.textContent = "Veuillez saisir la description de l'animal avant de le soumettre en adoption.";
        erreurDescription.style.display = 'block';
    }
    else if (regexVirgule.test(descriptionSelect.value)) {
        erreurDescription.textContent = "La description de l'animal ne peut pas contenir une virgule.";
        erreurDescription.style.display = 'block';
        valide = false;
    } else {
        erreurDescription.style.display = 'none';
        erreurDescription.textContent = '';
        valide = true;
    }
    return valide;
}

function validerCourriel() {
    const regexCourriel = /(?:[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*|"(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21\x23-\x5b\x5d-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])*")@(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?|\[(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?|[a-z0-9-]*[a-z0-9]:(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21-\x5a\x53-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])+)])/
    const courrielSelect = document.getElementById('email');
    const erreurCourriel = document.getElementById('emailError');
    let valide;
    if (regexVirgule.test(courrielSelect.value)) {
        erreurCourriel.textContent = "L'adresse courriel du propriétaire de l'animal ne peut pas contenir une virgule.";
        erreurCourriel.style.display = 'block';
        valide = false;
    } else if (!regexCourriel.test(courrielSelect.value)) {
        erreurCourriel.textContent = "L'adresse courriel du propriétaire de l'animal doit avoir un format valide.";
        erreurCourriel.style.display = 'block';
        valide = false;
    } else {
        erreurCourriel.style.display = 'none';
        erreurCourriel.textContent = '';
        valide = true;
    }
    return valide;
}

function validerAdresse() {
    let valide;
    const adresseSelect = document.getElementById('adresse');
    const erreurAdresse = document.getElementById('adresseError');
    if (adresseSelect.value === "") {
        erreurAdresse.textContent = "Veuillez saisir l'adresse où récupérer l'animal avant de le soumettre en adoption.";
        erreurAdresse.style.display = 'block';
    }
    else if (regexVirgule.test(adresseSelect.value)) {
        erreurAdresse.textContent = "L'adresse où récupérer l'animal ne peut pas contenir une virgule.";
        erreurAdresse.style.display = 'block';
        valide = false;
    } else {
        erreurAdresse.style.display = 'none';
        erreurAdresse.textContent = '';
        valide = true;
    }
    return valide;
}

function validerVille() {
    let valide;
    const villeSelect = document.getElementById('ville');
    const erreurVille = document.getElementById('villeError');
    if (villeSelect.value === "") {
        erreurVille.textContent = "Veuillez saisir la ville où récupérer l'animal avant de le soumettre en adoption.";
        erreurVille.style.display = 'block';
    }
    else if (regexVirgule.test(villeSelect.value)) {
        erreurVille.textContent = "La ville où récupérer l'animal ne peut pas contenir une virgule.";
        erreurVille.style.display = 'block';
        valide = false;
    } else {
        erreurVille.style.display = 'none';
        erreurVille.textContent = '';
        valide = true;
    }
    return valide;
}

function validerCp() {
    let valide;
    const regexCodePostal = /^[A-Za-z]\d[A-Za-z][ -]?\d[A-Za-z]\d$/;
    const cpSelect = document.getElementById('cp');
    const erreurCp = document.getElementById('cpError');
    if (cpSelect.value === "") {
        erreurCp.textContent = "Veuillez saisir le code postal où récupérer l'animal avant de le soumettre en adoption.";
        erreurCp.style.display = 'block';
    }
    else if (regexVirgule.test(cpSelect.value)) {
        erreurCp.textContent = "Le code postal où récupérer l'animal ne peut pas contenir une virgule.";
        erreurCp.style.display = 'block';
        valide = false;
    } else if (!regexCodePostal.test(cpSelect.value)) {
        erreurCp.textContent = "Le code postal où récupérer l'animal doit avoir un format valide.";
        erreurCp.style.display = 'block';
        valide = false;
    } else {
        erreurCp.style.display = 'none';
        erreurCp.textContent = '';
        valide = true;
    }
    return valide;
}
