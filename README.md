# projet 2025

Laeticia Chalah 

Pour rouler l'application, 

1/Exécuter index.py
2/Ouvrir sur un fureteur 
3/127.0.0.1:5000 comme URL
localhost sur le port par défaut de flask 5000


Le bouton chercher: 

-Pour chercher il suffit de cliquer sur la loupe en haut a droite de la page
-Un champ de saisi apparaitera pour saisir le mot clé.

La consultation: 
-la fonction get_animaux a été modifié pour pouvoir chercher 5 animaux au hasard.
-Au chargement de la page 5 animaux sont choisis parmi les animaux disponibles dans la base de données.

La mise en Adoption: 
-La validation se fait au moment de la soumission.
-Si on choisi de soumettre un formulaire qui ne répond pas aux éxigences:
 -Des messages d'erreurs apparaissent au fur et à mesures pour orienter l'utilisateur vers les bonnes 
 valeurs dépendemment de ce qu'il décide de saisir.
 -Ceci empeche la soumission de l'animal pour adoption.
 -Une fois tous les champs remplis correctement, la page de l'animal crée apparait.
 -L'animal est ajouté dans la base de données.
