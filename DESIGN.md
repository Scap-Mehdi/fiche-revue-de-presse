# Charte graphique — Fiche source

Version 0.3.0 · Direction « Carnet de presse botanique ».

## Sources de conception

- [Guiraud-graphics : catalogue de styles UI/UX Pro Max](https://gitlab.com/mehdi_guiraud/Guiraud-graphics/-/blob/main/skills/ui-ux-pro-max/data/styles.csv) : Nature Distilled (61), Organic Biophilic (42) et inspiration éditoriale (66).
- [Brand](https://gitlab.com/mehdi_guiraud/Guiraud-graphics/-/blob/main/skills/ui-ux-pro-max-brand/SKILL.md) : identité, spécifications, cohérence.
- [Leonardo Colors](https://gitlab.com/mehdi_guiraud/Guiraud-graphics/-/blob/main/skills/leonardo-colors/SKILL.md) : ratios de contraste WCAG. Calcul direct de luminance sRGB, sans dépendance Leonardo à l'exécution.

## Identité

Ambiance papier crème, carnet de campagne, botanique sobre. L'icône associe une fiche à un motif végétal. Icônes PNG locales de 16, 32, 48, 128 px, générées puis redimensionnées avec palette optimisée. Aucun texte dans l'icône. Ne pas déformer, ne pas ajouter de détails au format 16 px.

## Palette

| Usage | Clair | Sombre |
| --- | --- | --- |
| Fond papier | #F7F1E3 | #202D23 |
| Fiche | #FFFCF5 | #2A382D |
| Encre | #26382B | #F7F1E3 |
| Texte secondaire | #53634B | #C0CFB9 |
| Vert identitaire | #234D35 | #D0E0C1 |
| Lien | #285D3C | #D0E0C1 |
| Terre cuite | #A34D32 | #F0AE8E |
| Bordure | #D8CCB4 | #53634B |
| Bouton | #234D35 | #D0E0C1 |
| Texte bouton | #FFF9ED | #203728 |

Les variables CSS sémantiques de popup.css constituent la source de vérité d'implémentation. Viser au moins 4,5:1 pour les textes normaux, 3:1 pour le focus visible et les composants concernés. Les bordures décoratives ne portent aucune information indispensable.

## Typographie

Georgia (titre 27 px, titre d'article 19 px), system-ui pour les métadonnées (14 px), libellés 11 px en capitales, texte d'aide 12 px. Aucune police distante.

## Interface

Popup de 350 px, marge intérieure 18 px, carte arrondie 16 px. Ordre : identité, titre, domaine, URL, partage par mail, état. Liens soulignés. Bouton de 46 px minimum, focus visible, mode sombre automatique. Pas d'animation, pas de texture chargée à distance, pas de télémétrie.

## Validation

Vérifier lisibilité à 16 px, modes clair/sombre, navigation clavier, titre très long, page interne, partage mail et URL complète. Aucun changement de permission ni de traitement des données.
