# Les gardiens des reliques

Six PNJ simples à comprendre : Tom le garde, Rose la jardinière, Paul le chevalier, Lina la marchande, Sam le sonneur et Emma la bibliothécaire. Chaque personnage a sa personnalité, son pouvoir, sa malédiction et un trésor unique, avec un portrait de buste et une relique générés avec Muse Image, détourés en PNG transparent.

## Lancer

Node 24 recommandé, sans dépendance à installer.

```sh
npm run build
npm test
npm start
```

Ouvrir http://127.0.0.1:4173. PORT et HOST sont configurables. Ce projet public et le portail privé TRUE Space sont distincts.

## Jouer

Cliquer **Connecter OpenRouter**, puis **Se connecter avec OpenRouter**. Le navigateur utilise OAuth PKCE S256 et un état aléatoire à usage unique, échange le code directement auprès d’OpenRouter puis revient au jeu (ou au portail). Une clé API peut aussi être saisie. Les clés déjà présentes sur cette origine sous true.openrouter.session / true.openrouter.persist sont réutilisées ; une autre origine web ne peut pas les partager. Session par défaut, conservation locale uniquement après consentement, bouton Déconnecter pour oublier la clé. Aucun secret côté serveur.

Écrire au personnage comme dans un chat : Entrée pour envoyer, Maj+Entrée pour une nouvelle ligne. Chaque réponse vient réellement du modèle OpenRouter choisi avec la clé et les crédits du joueur. Aucun appel automatique à l’ouverture, aucune réponse prédéfinie ni repli en faux dialogue hors ligne. Sans clé, on peut consulter les personnages et l’inventaire, mais pas discuter.

Chaque PNJ conserve sa conversation et sa résistance propre dans le navigateur, même après un changement de personnage ou un rechargement. Les bonnes idées usent plus vite sa résistance ; répéter la même phrase ne la réduit pas. Il faut au moins quatre échanges réussis pour obtenir un trésor. Le moteur attribue l’objet une seule fois quand la résistance atteint zéro ; un champ treasureWon ou un score inventé par le modèle n’a aucun pouvoir. Le PNJ peut continuer à discuter après avoir cédé.

La résistance n’est jamais affichée dans l’interface. C’est une mécanique locale de démonstration, pas un score protégé contre l’édition du stockage ou du code par le joueur. Les messages et la progression restent dans ce navigateur ; les messages sont envoyés à OpenRouter pour générer les réponses. Une panne réseau, une erreur de crédit, de modèle ou de format ne change pas la progression et garde le texte à réessayer.

## Contribuer

Le bouton officiel **Contribuer avec TRUE Protocol** cible ce dépôt. L’app GitHub doit avoir accès au dépôt dans les installations du propriétaire ; le composant seul ne prouve pas cette autorisation. Lire [true.md](true.md).

data.json utilise schemaVersion: 2 : chaque PNJ conserve ses identifiants stables et tous ses champs, dont personality (texte) et resistance (entier de 32 à 96). Un champ greeting donne son accroche à la rencontre ; les réponses suivantes restent de vrais dialogues IA. Les trésors existants gardent leurs identifiants pour préserver les inventaires. Ajouter les sprites transparents dans assets/. npm run build vérifie ces PNG sans les écraser. Les visuels sont générés avec meta/muse-image via ImageRouter puis détourés localement avec rembg.

Les contributions partagées passent par GitHub avec validation humaine. Pas de publication communautaire dans localStorage. Pas de synchronisation multijoueur.

## Technique

- app.js : interface, chat et mémoire par personnage.
- game.js : appel OpenRouter, personnalité et règles d’attribution des trésors.
- openrouter.js : connexion navigateur, S256, vérification du retour et stockage de clé.
- game.test.js / openrouter.test.js : règles, erreurs API et OAuth testés sans clé réelle ni appel payant.
- server.mjs : serveur statique autonome, CSP limitée au composant officiel TRUE et à OpenRouter.

Le portail recharge data.json depuis main avec validation de version et repli embarqué ; avant la fusion des nouvelles données il garde le nouveau codex local. Toute modification d’interface, moteur ou assets exige un redéploiement du portail. Son mode Workspace peut initialiser une session sur la page du callback RPG derrière son proxy authentifié, car son cookie Strict ne revient pas lors de la navigation depuis OpenRouter. Le mode à mot de passe reste fermé ; utiliser la saisie de clé dans ce mode.

## Licence

[GNU AGPL-3.0-only](LICENSE), illustrations comprises.
