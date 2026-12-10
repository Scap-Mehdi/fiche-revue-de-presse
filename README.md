# Fiche source

Version 0.3.0. Extension Manifest V3 pour Chrome et Firefox.

## Identité graphique

Nouvelle charte champêtre « Carnet de presse botanique », inspirée du dépôt [Guiraud-graphics](https://gitlab.com/mehdi_guiraud/Guiraud-graphics). Voir [DESIGN.md](DESIGN.md) pour les couleurs, la typographie et les références. Modes clair et sombre, sans ressource distante.

## Objectif

Afficher le titre, le nom d’hôte et le lien complet de la page web active.
Le titre et le lien ouvrent l’article dans un nouvel onglet.
Le bouton « Partager par mail » ouvre le gestionnaire mailto configuré,
avec un objet et un corps préremplis, sans destinataire ni envoi automatique.
Le titre est celui de l’onglet, pas nécessairement celui de l’article.

## Permission et confidentialité

La seule permission demandée est `activeTab`. Elle donne un accès temporaire
aux métadonnées de l’onglet actif après un clic sur l’extension.
Aucune permission globale `tabs` ou `host_permissions` n’est demandée.
Le nom d’hôte conserve les sous-domaines, mais exclut le protocole,
le port, le chemin, les paramètres et le fragment.
Aucun stockage, aucun appel réseau automatique et aucun script injecté dans la page.
Seul un clic explicite ouvre un lien ou transmet la fiche au gestionnaire mailto.
Le lien complet conserve les paramètres et le fragment : vérifiez qu’il ne
contient pas d’informations privées avant de le partager.
Les valeurs sont affichées en texte brut avec `textContent`.

## Télécharger depuis GitHub

1. Ouvrir https://github.com/Scap-Mehdi/fiche-revue-de-presse.
2. Cliquer sur Code, puis Download ZIP.
3. Décompresser le ZIP dans un dossier local.
4. Repérer le dossier contenant directement `manifest.json`,
   `popup.html`, `popup.css`, `popup.js`, `README.md` et le dossier `icons/`.

## Chrome

1. Ouvrir `chrome://extensions` dans la barre d’adresse.
2. Activer le mode développeur.
3. Cliquer sur Charger l’extension non empaquetée (Load unpacked).
4. Sélectionner le dossier contenant `manifest.json`.
5. Ouvrir une page web et cliquer sur Fiche source dans le menu Extensions.

Pour retirer le module, revenir sur `chrome://extensions`,
cliquer sur Supprimer dans la fiche Fiche source et confirmer.

## Firefox

1. Ouvrir `about:debugging` dans la barre d’adresse.
2. Cliquer sur Ce Firefox (This Firefox).
3. Cliquer sur Charger un module complémentaire temporaire.
4. Sélectionner le fichier `manifest.json` du dossier décompressé.
5. Ouvrir une page web et cliquer sur Fiche source dans le menu Extensions.

Pour retirer le module, revenir sur `about:debugging`, Ce Firefox,
puis cliquer sur Supprimer (Remove) dans la fiche du module.
Cette installation est temporaire et disparaît au redémarrage de Firefox.
Une installation permanente ordinaire exige un module signé par Mozilla.

## Essais à vérifier dans chaque navigateur

1. Ouvrir https://example.org/ : titre « Example Domain », domaine `example.org`.
2. Ouvrir https://www.iana.org/domains/reserved : domaine `www.iana.org`,
   sans protocole ni chemin (vérifier l’URL finale après redirection).
3. Sur example.org, ouvrir la console des outils de développement et saisir
   `document.title = ''`, puis fermer la console et ouvrir Fiche source.
   Vérifier « Titre indisponible » et `example.org`.
4. Ouvrir `chrome://extensions` dans Chrome ou `about:debugging` dans Firefox.
   Vérifier que les champs restent indisponibles et qu’un message invite
   à ouvrir une page HTTP ou HTTPS, si le navigateur autorise le popup.
   Sinon, vérifier que le navigateur bloque l’accès à cette page interne.

5. Cliquer sur le titre puis sur le lien : l’URL complète doit s’ouvrir dans un nouvel onglet.
6. Cliquer sur « Partager par mail » : vérifier l’objet, le titre, le domaine et le lien.
   Aucun destinataire n’est imposé, aucun message n’est envoyé automatiquement.
7. Épingler l’extension : vérifier la lisibilité de l’icône dans la barre du navigateur.

## Client de messagerie

Le partage repose sur le protocole `mailto:`. Le navigateur ou le système
doit disposer d’un gestionnaire mailto configuré (Mail, Thunderbird, Outlook,
ou un webmail enregistré comme gestionnaire). Si aucun gestionnaire n’est
configuré, définissez-en un dans les réglages de votre système ou navigateur.

## Mettre à jour

Remplacer les fichiers de l’ancienne version par ceux de la nouvelle, en
conservant le dossier `icons/`. Dans Chrome, cliquer sur Actualiser dans
`chrome://extensions`. Dans Firefox, utiliser Recharger dans `about:debugging`
ou retirer puis charger à nouveau le module temporaire.

## Documentation officielle

- https://developer.chrome.com/docs/extensions/develop/concepts/activeTab
- https://developer.mozilla.org/fr/docs/Mozilla/Add-ons/WebExtensions/activeTab_permission
