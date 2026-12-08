# J-Corporation ASBL — site V1

Six pages HTML indépendantes, CSS et JavaScript natifs. Aucun outil de compilation ni serveur nécessaire pour la prévisualisation.

## Prévisualisation
Décompresser l’archive, ouvrir `index.html` dans un navigateur. Pour un serveur local facultatif : `python -m http.server 8000`, puis http://localhost:8000.

## Personnalisation
Déposer les fichiers dans `assets/media/`, puis modifier `assets/config.js`. Les chemins sont relatifs au dossier du site. Pour les projets : `title`, `category`, `type` (`video` ou `photo`), `thumbnail`, `media`, `description`, `client`, `year`, `services`. Retirer `demo:true` uniquement pour un véritable projet. Pour YouTube utiliser une URL d’intégration (https://www.youtube-nocookie.com/embed/IDENTIFIANT), pour Vimeo une URL player.vimeo.com/video/IDENTIFIANT. Accueil : déposer un MP4 nommé showreel.mp4 dans assets/media/. La vidéo de fond se lance en boucle et sans son si le navigateur le permet. Le bouton ouvre le showreel dans un lecteur avec commandes. showreel peut désigner une autre vidéo ; showreelPoster permet de définir une image de secours. Sans vidéo, le fond reste noir.

## Publication
Créer un dépôt GitHub et importer les six HTML et le dossier assets à la racine. GitHub peut servir de stockage du code ; privilégier un hébergeur statique autorisant l’usage professionnel, par exemple Cloudflare Pages, connecté au dépôt. Aucun framework, aucune commande de build, répertoire de sortie : racine du dépôt. Ne pas publier de secrets dans config.js.

## Avant mise en ligne publique
- Remplacer les emplacements et exemples par les médias réels, autorisés à la publication.
- Confirmer les textes, les coordonnées, le logo, les profils d’équipe, les partenaires et les liens sociaux.
- Rédiger les mentions légales et la politique de confidentialité, vérifier les obligations applicables à l’ASBL et les intégrations tierces (polices Google, vidéos).
- Configurer un véritable service de formulaire compatible POST FormData/JSON et protection antispam, puis tester la réception. Le formulaire ne transmet rien tant que formEndpoint est vide. Ne pas y placer une clé secrète.
- Vérifier le site sur ordinateur et smartphone. Les effets respectent la préférence de réduction des animations. Les petits boutons RIFFLE ont une zone tactile agrandie sur mobile pour la lisibilité et l’accessibilité.

La page Partenaires et les questions fréquentes ont été supprimées ; toutes les sections sous la bannière d’accueil ont été retirées. Les demandes de partenariat passent par Contact.
