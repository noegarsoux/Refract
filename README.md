# Refract - Effet de Fragmentation

Un outil de creative coding pour créer un effet de fragmentation visuelle sur du texte et des images, inspiré des techniques de design graphique.

## Description

Cet outil reproduit un effet de fragmentation où :
1. Le texte/SVG est dupliqué en deux instances
2. Chaque instance est découpée en bandes verticales de largeur égale
3. Les séparations entre les bandes de l'instance 2 sont décalées de moitié par rapport à celles de l'instance 1
4. Les bandes des deux instances sont interpolées pour créer l'effet final de fragmentation

## Utilisation

1. Ouvrez `index.html` dans un navigateur web moderne
2. Entrez votre texte dans le champ "Texte à fragmenter"
3. Ajustez les paramètres :
   - **Taille de police** : Contrôle la taille du texte
   - **Nombre de bandes** : Détermine le nombre de bandes verticales (plus il y en a, plus l'effet est fin)
   - **Décalage vertical** : Espace entre les deux instances du texte
   - **Intensité d'interpolation** : Contrôle le mélange entre les deux instances (0 = seulement instance 1, 100 = seulement instance 2, 50 = mélange équilibré)
   - **Mode couleur** : Noir ou couleur personnalisée
4. Cliquez sur "Régénérer" pour appliquer les changements
5. Cliquez sur "Télécharger" pour sauvegarder le résultat en PNG

## Technologies

- **p5.js** : Bibliothèque JavaScript pour le creative coding
- HTML5 Canvas pour le rendu

## Structure du projet

- `index.html` : Interface utilisateur et structure HTML
- `sketch.js` : Logique principale de l'effet de fragmentation
- `README.md` : Documentation du projet

## Fonctionnement technique

L'algorithme fonctionne en plusieurs étapes :

1. **Duplication** : Création de deux graphiques séparés contenant le même texte
2. **Découpage en bandes** : 
   - Instance 1 : bandes alignées à x = 0, bandWidth, 2*bandWidth, etc.
   - Instance 2 : bandes alignées à x = bandWidth/2, 3*bandWidth/2, 5*bandWidth/2, etc.
3. **Interpolation** : Superposition des deux ensembles de bandes avec transparence variable selon le facteur d'interpolation

## Personnalisation

Vous pouvez modifier le code pour :
- Ajouter le support des SVG (en utilisant `loadImage()` ou `loadSVG()` de p5.js)
- Changer les couleurs par défaut
- Ajouter d'autres effets visuels
- Modifier l'algorithme d'interpolation

