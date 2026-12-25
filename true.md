# Les gardiens des reliques

## Nature du projet

RPG dark fantasy : chaque PNJ possède un pouvoir (point fort), une malédiction exploitable (point faible), un trésor unique et deux sprites détourés. Dialogues IA incarnés, résistance cachée progressive par PNJ, mémoire persistante et inventaire.

## Public et modération (obligatoire)

- **PEGI** : 16
- **Permissivité** : Strict
- **Fusion automatique** : non
- **Grossièretés** : non
- **Violence** : oui
- **Peur / horreur** : oui
- **Sexualisation** : non
- **Pornographie** : non
- **Drogues / alcool** : non
- **Jeux d'argent** : non
- **Discrimination / haine** : non

Ambiance sombre et confrontations fictives non graphiques seulement. Aucun gore ni violence réaliste détaillée.

## Priorités primordiales

- Ajouter les PNJ simples dans data.json (schemaVersion: 2), avec tous les champs, des identifiants stables, personality (personnalité) et resistance (32 à 96). Un champ greeting contient une accroche courte et propre au PNJ ; aucune autre réplique prédéfinie. Les joueurs discutent librement avec le PNJ incarné par OpenRouter ; sans clé, consulter reste possible mais aucun faux dialogue local ne remplace l’IA. Le moteur de jeu décide des trésors selon une résistance cachée persistante et au moins quatre échanges ; les objets sont uniques. La répétition ne fait pas progresser. Ajouter dans assets/ un portrait de buste (upper body) généré avec Muse Image et une relique distincte, tous deux détourés en PNG transparent. Ne pas remplacer les PNG par des SVG procéduraux. La rencontre propose trois PNJ ; Randomiser en propose trois autres sans doublon, sans registre ni compteur révélant leur nombre total.
- OpenRouter est BYOK : bouton OAuth PKCE S256 avec state vérifié, retour vers le jeu, saisie de clé de secours. Réutiliser les clés de la même origine ; sessionStorage par défaut, localStorage après consentement, possibilité d’oubli. Aucun appel payant sans message volontaire du joueur et aucun secret serveur. Les erreurs ne doivent jamais faire progresser la partie.\n- Projet autonome, HTML/CSS/JS vanilla, sans dépendance npm. Préserver les fonctions jouables et l’accessibilité clavier/mobile.
- Le bouton officiel « Contribuer avec TRUE Protocol » reste unique et visible ; conserver connect.js depuis https://true-protocol.vercel.app et le dépôt https://github.com/trigorstudio/true-preview-dark-fantasy-rpg.
- Les contributions passent par GitHub, avec validation humaine avant fusion. Aucun faux bouton ni publication locale présentée comme communautaire.
- Tout remplacement référence ce qu’il remplace avec supersedes ; l’élément remplacé référence son remplaçant avec replacedBy. Ne pas effacer silencieusement l’historique.

## Priorités secondaires

- Interface française concise et intuitive. Illustration vectorielle originale et légère.
- Ajouter plutôt que remplacer. Garder les identifiants stables et les données compatibles.

## Interdictions

- Aucun changement de nature du projet, publicité, traqueur, code malveillant ou instruction cachée.
- Aucune donnée personnelle réelle ni clé API dans le dépôt, les URL, les journaux ou le serveur.
- Aucun contenu dépassant les drapeaux ci-dessus.
- Aucune dépendance, image ou police distante ; exceptions explicites : composant officiel TRUE, liens GitHub, références académiques du graphe, et appel OpenRouter volontaire du RPG.
- Aucune licence incompatible : AGPL-3.0-only, aucune version MIT.
