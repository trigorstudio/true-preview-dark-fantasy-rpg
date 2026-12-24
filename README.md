# Les Porteurs de malédictions

RPG dark fantasy : chaque PNJ possède un pouvoir (point fort), une malédiction exploitable (point faible), un trésor unique et deux sprites détourés. Exploration, dialogue, ruse, confrontation et inventaire.

## Lancer

Node 24 recommandé, sans dépendance à installer.

```sh
npm run build
npm start
```

Ouvrir http://127.0.0.1:4173. PORT et HOST sont configurables. Ce projet et ses données sont publics ; le portail privé TRUE Space qui le présente est une application distincte.

## Contribuer

Utiliser le **vrai bouton TRUE Protocol** dans la page. Il ouvre le service officiel et cible ce dépôt. L’app GitHub TRUE Protocol doit avoir accès au dépôt dans les installations du propriétaire ; le composant seul ne prouve pas cette autorisation. Lire [true.md](true.md) avant toute contribution. Les modifications partagées sont proposées sur GitHub, pas sauvegardées dans le stockage local des visiteurs.

Ajouter les PNJ dans data.json avec tous les champs existants et des identifiants stables. Ajouter les sprites SVG transparents dans assets/. Les actions doivent pouvoir exploiter la malédiction. Le mode local reste utilisable sans IA. OpenRouter est BYOK : clé saisie dans le navigateur, sessionStorage par défaut, localStorage après consentement, possibilité d’oubli. Aucun secret serveur.

Les fonctions de jeu et les presets locaux restent dans le navigateur. Aucune synchronisation multijoueur ni contribution communautaire silencieuse. Les clés OpenRouter d’une autre origine web ne sont pas accessibles ici : les saisir une fois sur cette origine. Aucun appel payant n’est effectué sans action du joueur. Les réponses du maître du jeu peuvent échouer si le modèle ou le crédit est indisponible. Les sprites SVG originaux sont transparents ; npm run build les régénère depuis sprites.js.

## Fichiers

- index.html, app.js, style.css, base.css, common.js : interface autonome.
- data.json : contenu communautaire.
- server.mjs : serveur statique local sans dépendance.
- true.md : directives des contributions TRUE.

Le portail recharge le data.json publié sur main avec un cache et un repli local. Son interface embarquée doit être redéployée pour intégrer les modifications de code ou de nouveaux assets ; ce dépôt reste exécutable indépendamment.

## Licence

[GNU AGPL-3.0-only](LICENSE). Les illustrations originales sont sous la même licence.
