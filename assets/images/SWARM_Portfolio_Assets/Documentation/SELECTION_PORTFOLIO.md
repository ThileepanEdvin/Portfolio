# Sélection pour le portfolio SWARM

## Image principale

[Vue générale avec un robot chargé et son inspecteur](../00_Selection_Principale/01_Image_principale_SWARM.webp). La carte, l’itinéraire, les équipements et les indicateurs expliquent le projet dès le premier regard. Garder la version large sur ordinateur et permettre d’ouvrir l’original sur mobile pour lire l’inspecteur. [PNG original](../00_Selection_Principale/01_Image_principale_SWARM.png)

## Parcours à montrer en premier

1. **Cycle de commande — carrousel en cinq à six images.** Commencer par le stock initial et la commande en attente. Enchaîner réservation, transport, déchargement et commande terminée. Ajouter le stock final et les mouvements pour une audience Data. [Série complète](../03_Cycle_De_Commande/)
2. **Navigation autonome — diptyque.** Montrer l’itinéraire de départ puis la case rendue impraticable. Le visuel de poursuite constitue un troisième plan au besoin. [Avant](../05_Algorithmique_Navigation/01_Astar_trajet_avant_obstacle.webp) · [Après](../05_Algorithmique_Navigation/02_Astar_detour_apres_obstacle.webp)
3. **Arena — comparaison contrôlée.** Placer la vue pendant le duel puis le rapport urgences. Mentionner Sprint / Priority First, 100 demandes, horizon de 60 s simulées et 0 / 32 urgences livrées. Ajouter le cas Eco Drive pour montrer qu’un score local ne garantit pas la dépense totale. [Duel](../07_Arena_Strategies/02_Duel_urgences_en_cours.webp) · [Rapport](../07_Arena_Strategies/03_Rapport_urgences.webp) · [Énergie](../07_Arena_Strategies/04_Rapport_energie_Sprint_Eco.webp)
4. **Indicateurs — écran et événement.** Montrer Analytics après la charge, puis un extrait du journal dans un panneau secondaire. [Analytics](../08_Analytics_Data/01_Analytics_apres_charge_reelle.webp) · [Journal](../08_Analytics_Data/02_Journal_evenements_operationnels.webp)
5. **Résilience — carrousel court.** Comparer la panne avant prélèvement, l’immobilisation avec colis puis la réparation. [Série Lab](../06_Lab_Incidents/)

## Images complémentaires

- La répartition automatique du stock permet d’illustrer les capacités et la règle de placement. [Approvisionnement](../02_Stocks_Approvisionnement/04_Placement_automatique_multi_rayons.webp)
- La flotte permet un duo parlant : règle COCA de R001 puis refus de lui imposer FANTA. [Règle](../04_Gestion_Flotte/04_Autorisation_produit_R001.webp) · [Refus métier](../04_Gestion_Flotte/05_R001_refuse_pour_Fanta.webp)
- SWARM Copilot sert une vignette secondaire montrant aperçu et confirmation. Préciser qu’il s’agit d’un parseur local d’intentions. [Aperçu](../09_Copilot/02_Apercu_commande_avant_confirmation.webp)
- Utiliser les extraits de validation dans les détails techniques et indiquer la date des exécutions archivées. [Vitest](../11_Tests_Validation/01_Vitest_resultats_archives.webp) · [Playwright](../11_Tests_Validation/02_Playwright_resultats_archives.webp)

## Éléments à expliquer avec un schéma

- **Modèle de données.** Relier Produit, Rayonnage, Mouvement, Commande et Robot, avec les clés SKU et identifiants. Repérer l’instantané local et distinguer l’historique court d’un registre exhaustif.
- **Séquence stock et commande.** Visualiser les changements successifs du stock physique, de la réserve, de la quantité à bord et de la recette.
- **Montage Arena.** Un état de référence, deux copies indépendantes, une horloge et des métriques comparées. Séparer paramètres et résultat observé.
- **Flux technique.** Interface React/SVG, services métier TypeScript, moteur et stockage local. Les captures montrent les comportements, le schéma explique les responsabilités.

[Revenir à l’index complet](INDEX_CAPTURES.md)
