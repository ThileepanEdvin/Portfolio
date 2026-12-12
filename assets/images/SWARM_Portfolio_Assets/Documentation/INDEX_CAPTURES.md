# Index des captures SWARM

**60 captures, 60 variantes WebP et 12 séries numérotées.** La campagne montre l’application locale réellement manipulée. La série 11 présente séparément les sources techniques archivées et des lectures Git du dépôt. Les dossiers ont été préparés pour le portfolio, à part du dépôt.

Sessions Microsoft Edge pilotées par Playwright, contexte vierge par série. Fenêtre de 1 920 × 1 080 px à densité 1. Deux prises pleine page ont une hauteur supérieure pour préserver le tableau et le graphique. Le thème sombre domine. La variante claire est signalée dans la série 10. Les PNG restent les originaux de capture. Les WebP sans perte ont été vérifiés pixel par pixel. Les identifiants de robots, produits, crédits et événements appartiennent à des scénarios fictifs. L’énergie, la distance et les durées de mission sont simulées.

- [Sélection et ordre de présentation](SELECTION_PORTFOLIO.md)
- [Observations et mesures de la campagne](RESULTATS_OBSERVES.json)
- [Dimensions et empreintes des images](CONTROLE_IMAGES.json)
- [Extraits des preuves historiques](../11_Tests_Validation/Sources/)

## Résultats à retenir

- **Cycle O060.** 100 unités avant création, puis 100 physiques / 1 réservée / 99 disponibles au premier départ. Pendant le transport, le stock physique est de 99 et le robot porte 1 unité. À la fin, 10 unités livrées, 90 restantes et 120 crédits de recette. Les dix trajets sont affectés à R001. Le déchargement est également capturé.
- **Autorisations.** Quand R001 est limité à COCA, une tentative d’affectation manuelle de FANTA est bloquée. La commande automatique de 3 Fanta est livrée par R002, R003 et R004 suivant les affectations enregistrées.
- **Stocks répartis.** Coût d’approvisionnement : 360 €  Emplacements retenus :  A-2 · 10 unités A-3 · 30 unités A-4 · 5 unités. Le Sandbox a ensuite dispensé de 96 crédits sur 12 unités, budget inchangé.
- **Lab.** Avant prélèvement, la panne libère 1 réservation. Après prélèvement, le robot immobilisé conserve 1 colis et reprend son état de transport après réparation. Chaque réparation a coûté 90 crédits simulés.
- **Analytics.** 25 commandes complètes après charge, débit affichable 1034.5 commandes par heure simulée, moyenne 47.88 s, 634 m, 98.22 unités d’énergie, 5240 crédits de recette et 22.72 crédits de dépense.
- **Configuration.** La session de démonstration passe de 6 à 7 robots et de 47 à 51 équipements. Le budget passe de 12 500 à 9 710 crédits et le rechargement retrouve la sauvegarde en pause.

## Arena, mesures relevées dans l’interface

Les chiffres sont dans l’ordre **équipe A / équipe B**, à l’horizon fixé. L’indice de Jain concerne les colis livrés par robot. Ces mesures décrivent les scénarios définis ici. Les rapports historiques d’octobre 2026 apparaissent à part dans la série 11.

| Duel | Scénario | Charge | Horizon simulé | Commandes terminées | Urgentes livrées | Énergie (unités) | Jain | Résultat |
| --- | --- | ---: | ---: | --- | --- | --- | --- | --- |
| Sprint / Priority First | urgent | 100 | 60 s | 30 / 32 | 0 / 32 | 72.6 / 69.9 | 98.7 % / 99.2 % | PRIORITY FIRST remporte ce scénario |
| Sprint / Eco Drive | energy | 50 | 120 s | 18 / 11 | 7 / 5 | 171.4 / 200.6 | 94.0 % / 90.6 % | SPRINT remporte ce scénario |
| Smart Balance / Battery Guardian | batteries | 50 | 120 s | 26 / 25 | 8 / 8 | 127.9 / 122.5 | 92.0 % / 92.5 % | SMART BALANCE remporte ce scénario |
| Sprint / Fleet Fairness | fleet | 100 | 300 s | 100 / 100 | 41 / 41 | 184.9 / 193.6 | 99.8 % / 99.7 % | SPRINT remporte ce scénario |
| Priority First / Priority First | urgent | 25 | 60 s | 25 / 25 | 8 / 8 | 55.8 / 55.8 | 99.2 % / 99.2 % | Égalité sur les critères de résultat |

**Reproductibilité observée.** Priority First contre lui-même : mêmes valeurs entre les deux équipes, mêmes lignes lors du rejeu. La partie principale sauvegardée correspond encore à son état de départ après le retour de l’Arena.

**Limites de la campagne.** La flotte permet une sélection multiple de rayonnages pour un robot. Aucun contrôle de sélection simultanée de plusieurs robots n’a été identifié dans cette interface. La série navigation documente l’arrivée en recharge. La reprise d’une commande précise *après charge complète* n’a pas été isolée. Le Lab privilégie panne avant/après prise du colis et batterie critique. Rupture, saturation des stations, dépôt inaccessible et pannes multiples ne disposent pas de leur propre série. Les tests complets historiques n’ont pas été relancés. Les images de validation présentent un lecteur de preuves, et les extraits textuels d’origine sont identifiés en regard. Les chemins utilisateur sont masqués dans les extraits. Aucun terminal fictif n’est utilisé.

## 00_Selection_Principale

Image principale de la collection, simulation active puis figée pour lire les données.

### Un entrepôt robotisé en activité

- **Fichier** [01_Image_principale_SWARM.png](../00_Selection_Principale/01_Image_principale_SWARM.png) · [WebP](../00_Selection_Principale/01_Image_principale_SWARM.webp)
- **Contexte** Visite guidée intégrée, état réel affiché dans la rubrique Simulation.
- **Manipulation** Après au moins cinq commandes achevées, ouvrir Simulation et suivre R001 avec un colis à bord. Activer les itinéraires et agrandir la carte d’un cran.
- **Résultat observé** 5 commandes terminées au moment de la capture. L’itinéraire du robot chargé et les indicateurs sont visibles.
- **Intérêt portfolio** Image principale du projet, lisible par des lecteurs RH et techniques.
- **Légende proposée** 5 commandes terminées au moment de la capture. L’itinéraire du robot chargé et les indicateurs sont visibles.

## 01_Decouverte_Generale

Prise en main et visite guidée intégrée.

### Guide d’accueil SWARM

- **Fichier** [01_Accueil_guide_SWARM.png](../01_Decouverte_Generale/01_Accueil_guide_SWARM.png) · [WebP](../01_Decouverte_Generale/01_Accueil_guide_SWARM.webp)
- **Contexte** Prise en main et visite guidée intégrée.
- **Manipulation** Ouvrir le guide intégré sur le premier écran.
- **Résultat observé** Le guide décrit simulation locale et commandes de prise en main.
- **Intérêt portfolio** Présenter le produit dès l’ouverture.
- **Légende proposée** Le guide décrit simulation locale et commandes de prise en main.

### Entrepôt en activité

- **Fichier** [02_Entrepot_en_activite.png](../01_Decouverte_Generale/02_Entrepot_en_activite.png) · [WebP](../01_Decouverte_Generale/02_Entrepot_en_activite.webp)
- **Contexte** Prise en main et visite guidée intégrée.
- **Manipulation** Lancer la démo guidée puis figer plusieurs robots au travail avec itinéraires affichés.
- **Résultat observé** 6 robots affectés au moment du gel, avec des colis en transport.
- **Intérêt portfolio** Montrer la carte, les équipements et les indicateurs en une seule vue.
- **Légende proposée** 6 robots affectés au moment du gel, avec des colis en transport.

### Robot chargé et inspecteur

- **Fichier** [03_Inspecteur_robot_charge.png](../01_Decouverte_Generale/03_Inspecteur_robot_charge.png) · [WebP](../01_Decouverte_Generale/03_Inspecteur_robot_charge.webp)
- **Contexte** Prise en main et visite guidée intégrée.
- **Manipulation** Sélectionner R003 lorsqu’il transporte une unité.
- **Résultat observé** Le robot porte 1 colis avec batterie, mission et décision dans l’inspecteur.
- **Intérêt portfolio** Faire le lien entre un objet animé et les données de son état.
- **Légende proposée** Le robot porte 1 colis avec batterie, mission et décision dans l’inspecteur.

## 02_Stocks_Approvisionnement

Parties normales, catalogue COCA/FANTA et choix d’approvisionnement.

### Catalogue des produits

- **Fichier** [01_Catalogue_produits.png](../02_Stocks_Approvisionnement/01_Catalogue_produits.png) · [WebP](../02_Stocks_Approvisionnement/01_Catalogue_produits.webp)
- **Contexte** Partie normale isolée, produit fictif COCA, 100 unités à 8 crédits et prix unitaire de vente 12.
- **Manipulation** Créer COCA et FANTA depuis Produits.
- **Résultat observé** Les références apparaissent avec leurs valeurs respectives de 12 et 10 crédits.
- **Intérêt portfolio** Illustrer la distinction entre catalogue et stock physique.
- **Légende proposée** Les références apparaissent avec leurs valeurs respectives de 12 et 10 crédits.

### Configuration de A-1

- **Fichier** [02_Configuration_rayonnage.png](../02_Stocks_Approvisionnement/02_Configuration_rayonnage.png) · [WebP](../02_Stocks_Approvisionnement/02_Configuration_rayonnage.webp)
- **Contexte** Partie normale isolée, produit fictif COCA, 100 unités à 8 crédits et prix unitaire de vente 12.
- **Manipulation** Associer le SKU COCA à A-1 puis enregistrer les paramètres.
- **Résultat observé** Le rayon affiche 0 unité.
- **Intérêt portfolio** Montrer que paramétrage et approvisionnement sont séparés.
- **Légende proposée** Le rayon affiche 0 unité.

### Aperçu de l’approvisionnement

- **Fichier** [03_Apercu_approvisionnement_payant.png](../02_Stocks_Approvisionnement/03_Apercu_approvisionnement_payant.png) · [WebP](../02_Stocks_Approvisionnement/03_Apercu_approvisionnement_payant.webp)
- **Contexte** Partie normale isolée, produit fictif COCA, 100 unités à 8 crédits et prix unitaire de vente 12.
- **Manipulation** Choisir A-1, COCA et 100 unités en mode payant.
- **Résultat observé** L’interface propose 100 unités pour 800 crédits.
- **Intérêt portfolio** Rendre visible le coût métier avant confirmation.
- **Légende proposée** L’interface propose 100 unités pour 800 crédits.

### Placement automatique multi-rayons

- **Fichier** [04_Placement_automatique_multi_rayons.png](../02_Stocks_Approvisionnement/04_Placement_automatique_multi_rayons.png) · [WebP](../02_Stocks_Approvisionnement/04_Placement_automatique_multi_rayons.webp)
- **Contexte** A-2 et A-3 de capacité 30, SKU FANTA.
- **Manipulation** Préremplir A-2 à 20/30, limiter A-3 à 30 puis demander 45 Fanta en automatique.
- **Résultat observé** Coût d’approvisionnement : 360 € Emplacements retenus : A-2 · 10 unités A-3 · 30 unités A-4 · 5 unités
- **Intérêt portfolio** Illustrer capacité finie, ordre de préférence et allocation multi-rayons.
- **Légende proposée** Coût d’approvisionnement : 360 € Emplacements retenus : A-2 · 10 unités A-3 · 30 unités A-4 · 5 unités.

### Approvisionnement Sandbox

- **Fichier** [05_Apercu_gratuit_sandbox.png](../02_Stocks_Approvisionnement/05_Apercu_gratuit_sandbox.png) · [WebP](../02_Stocks_Approvisionnement/05_Apercu_gratuit_sandbox.webp)
- **Contexte** Parties normales, catalogue COCA/FANTA et choix d’approvisionnement.
- **Manipulation** Activer le Sandbox et préparer 12 Fanta.
- **Résultat observé** Le tarif de l’approvisionnement passe à zéro dans l’aperçu.
- **Intérêt portfolio** Distinguer le scénario d’expérimentation et le flux payant.
- **Légende proposée** Le tarif de l’approvisionnement passe à zéro dans l’aperçu.

## 03_Cycle_De_Commande

Une seule commande de dix unités dans une session normale isolée, un colis par trajet.

### Stock initial de 100 unités

- **Fichier** [01_Stock_initial_100_unites.png](../03_Cycle_De_Commande/01_Stock_initial_100_unites.png) · [WebP](../03_Cycle_De_Commande/01_Stock_initial_100_unites.webp)
- **Contexte** Partie normale isolée, produit fictif COCA, 100 unités à 8 crédits et prix unitaire de vente 12.
- **Manipulation** Confirmer le stock puis survoler A-1.
- **Résultat observé** 100 physiques et disponibles, 0 réservée, budget débité de 800 crédits.
- **Intérêt portfolio** Fixer le point de départ de la réconciliation.
- **Légende proposée** 100 physiques et disponibles, 0 réservée, budget débité de 800 crédits.

### Commande créée et en attente

- **Fichier** [02_Commande_10_unites_en_attente.png](../03_Cycle_De_Commande/02_Commande_10_unites_en_attente.png) · [WebP](../03_Cycle_De_Commande/02_Commande_10_unites_en_attente.webp)
- **Contexte** Partie normale isolée, produit fictif COCA, 100 unités à 8 crédits et prix unitaire de vente 12.
- **Manipulation** Créer une commande de 10 unités affectée manuellement à R001, à l’arrêt.
- **Résultat observé** Une ligne en attente, 0/10 livré, aucune recette.
- **Intérêt portfolio** Isoler la création de l’affectation réelle par le moteur.
- **Légende proposée** Une ligne en attente, 0/10 livré, aucune recette.

### Stock physique, réservé et disponible

- **Fichier** [03_Reservation_physique_disponible.png](../03_Cycle_De_Commande/03_Reservation_physique_disponible.png) · [WebP](../03_Cycle_De_Commande/03_Reservation_physique_disponible.webp)
- **Contexte** Partie normale isolée, produit fictif COCA, 100 unités à 8 crédits et prix unitaire de vente 12.
- **Manipulation** Avancer jusqu’à l’affectation de R001 et survoler A-1.
- **Résultat observé** Le colis réservé est encore sur le rayon : stock physique 100, réservé 1, disponible 99.
- **Intérêt portfolio** Expliquer l’engagement de stock au fil des trajets.
- **Légende proposée** Le colis réservé est encore sur le rayon : stock physique 100, réservé 1, disponible 99.

### Affectation et trajet de R001

- **Fichier** [04_Affectation_et_trajet_R001.png](../03_Cycle_De_Commande/04_Affectation_et_trajet_R001.png) · [WebP](../03_Cycle_De_Commande/04_Affectation_et_trajet_R001.webp)
- **Contexte** Partie normale isolée, produit fictif COCA, 100 unités à 8 crédits et prix unitaire de vente 12.
- **Manipulation** Sélectionner R001 avant prélèvement dans Simulation.
- **Résultat observé** Inspecteur et trajet vers A-1 visibles pendant la mission.
- **Intérêt portfolio** Relier la commande à un robot, un itinéraire et une décision.
- **Légende proposée** Inspecteur et trajet vers A-1 visibles pendant la mission.

### Colis prélevé en transport

- **Fichier** [05_Colis_en_transport.png](../03_Cycle_De_Commande/05_Colis_en_transport.png) · [WebP](../03_Cycle_De_Commande/05_Colis_en_transport.webp)
- **Contexte** Partie normale isolée, produit fictif COCA, 100 unités à 8 crédits et prix unitaire de vente 12.
- **Manipulation** Attendre le passage en transport et mettre en pause.
- **Résultat observé** R001 porte un colis. Le stock physique a baissé de 100 à 99, la livraison n’est pas encore enregistrée.
- **Intérêt portfolio** Distinguer prélèvement et livraison.
- **Légende proposée** R001 porte un colis. Le stock physique a baissé de 100 à 99, la livraison n’est pas encore enregistrée.

### Déchargement au dépôt

- **Fichier** [05b_Depot_dechargement_en_cours.png](../03_Cycle_De_Commande/05b_Depot_dechargement_en_cours.png) · [WebP](../03_Cycle_De_Commande/05b_Depot_dechargement_en_cours.webp)
- **Contexte** Partie normale isolée, produit fictif COCA, 100 unités à 8 crédits et prix unitaire de vente 12.
- **Manipulation** Suivre R001 jusqu’au dépôt et geler la phase de déchargement.
- **Résultat observé** Le colis arrive au dépôt, l’inspecteur identifie la phase de déchargement.
- **Intérêt portfolio** Isoler le moment de la remise du colis.
- **Légende proposée** Le colis arrive au dépôt, l’inspecteur identifie la phase de déchargement.

### Commande complète et recette

- **Fichier** [06_Commande_terminee_10_sur_10.png](../03_Cycle_De_Commande/06_Commande_terminee_10_sur_10.png) · [WebP](../03_Cycle_De_Commande/06_Commande_terminee_10_sur_10.webp)
- **Contexte** Partie normale isolée, produit fictif COCA, 100 unités à 8 crédits et prix unitaire de vente 12.
- **Manipulation** Accélérer la simulation et ouvrir les commandes après la dernière livraison.
- **Résultat observé** 10/10 livrées et 120 crédits de recettes cumulées.
- **Intérêt portfolio** Clore la preuve de réconciliation.
- **Légende proposée** 10/10 livrées et 120 crédits de recettes cumulées.

### Stock final et traçabilité

- **Fichier** [07_Stock_final_90_et_mouvements.png](../03_Cycle_De_Commande/07_Stock_final_90_et_mouvements.png) · [WebP](../03_Cycle_De_Commande/07_Stock_final_90_et_mouvements.webp)
- **Contexte** Partie normale isolée, produit fictif COCA, 100 unités à 8 crédits et prix unitaire de vente 12.
- **Manipulation** Ouvrir les mouvements de A-1 après livraison.
- **Résultat observé** 90 unités restantes et trace des prélèvements liés à la commande.
- **Intérêt portfolio** Montrer le lien stock–mouvement–commande.
- **Légende proposée** 90 unités restantes et trace des prélèvements liés à la commande.

## 04_Gestion_Flotte

Session dédiée avec R001 restreint et commande FANTA de 3 unités.

### Vue de gestion de la flotte

- **Fichier** [01_Flotte_cartographiee.png](../04_Gestion_Flotte/01_Flotte_cartographiee.png) · [WebP](../04_Gestion_Flotte/01_Flotte_cartographiee.webp)
- **Contexte** Session dédiée avec R001 restreint et commande FANTA de 3 unités.
- **Manipulation** Ouvrir la flotte depuis le menu.
- **Résultat observé** Les six robots figurent sur la carte et dans la liste d’états.
- **Intérêt portfolio** Présenter la flotte et ses états opérationnels.
- **Légende proposée** Les six robots figurent sur la carte et dans la liste d’états.

### Liste et opérations de flotte

- **Fichier** [02_Flotte_liste_et_actions.png](../04_Gestion_Flotte/02_Flotte_liste_et_actions.png) · [WebP](../04_Gestion_Flotte/02_Flotte_liste_et_actions.webp)
- **Contexte** Session dédiée avec R001 restreint et commande FANTA de 3 unités.
- **Manipulation** Afficher la liste détaillée.
- **Résultat observé** Vue tabulaire avec identité, état, batterie et actions disponibles.
- **Intérêt portfolio** Valoriser le pilotage et la maintenance.
- **Légende proposée** Vue tabulaire avec identité, état, batterie et actions disponibles.

### Sélection multiple de rayonnages

- **Fichier** [03_Selection_multiple_rayonnages.png](../04_Gestion_Flotte/03_Selection_multiple_rayonnages.png) · [WebP](../04_Gestion_Flotte/03_Selection_multiple_rayonnages.webp)
- **Contexte** Session dédiée avec R001 restreint et commande FANTA de 3 unités.
- **Manipulation** Sélectionner A-1 et A-2 pour le même robot.
- **Résultat observé** Deux rayonnages sélectionnés, avec confirmation et annulation.
- **Intérêt portfolio** Illustrer la configuration spatiale des accès individuels.
- **Légende proposée** Deux rayonnages sélectionnés, avec confirmation et annulation.

### R001 limité au Coca-Cola

- **Fichier** [04_Autorisation_produit_R001.png](../04_Gestion_Flotte/04_Autorisation_produit_R001.png) · [WebP](../04_Gestion_Flotte/04_Autorisation_produit_R001.webp)
- **Contexte** Session dédiée avec R001 restreint et commande FANTA de 3 unités.
- **Manipulation** Choisir le mode produit et enregistrer COCA uniquement.
- **Résultat observé** Le produit autorisé est affiché pour R001.
- **Intérêt portfolio** Montrer une règle individuelle qui contrôle l’affectation.
- **Légende proposée** Le produit autorisé est affiché pour R001.

### Refus métier pour R001

- **Fichier** [05_R001_refuse_pour_Fanta.png](../04_Gestion_Flotte/05_R001_refuse_pour_Fanta.png) · [WebP](../04_Gestion_Flotte/05_R001_refuse_pour_Fanta.webp)
- **Contexte** Session dédiée avec R001 restreint et commande FANTA de 3 unités.
- **Manipulation** Essayer de commander 3 Fanta en imposant R001.
- **Résultat observé** L’ordre est désactivé et le motif d’accès est visible.
- **Intérêt portfolio** Prouver que la permission agit au-delà du visuel.
- **Légende proposée** L’ordre est désactivé et le motif d’accès est visible.

### Livraison par la flotte compatible

- **Fichier** [06_Fanta_livre_par_robots_compatibles.png](../04_Gestion_Flotte/06_Fanta_livre_par_robots_compatibles.png) · [WebP](../04_Gestion_Flotte/06_Fanta_livre_par_robots_compatibles.webp)
- **Contexte** Session dédiée avec R001 restreint et commande FANTA de 3 unités.
- **Manipulation** Revenir à l’affectation automatique et laisser la commande se terminer.
- **Résultat observé** 3/3 Fanta livrés, affectations relevées : R002, R003, R004. Aucune à R001.
- **Intérêt portfolio** Compléter le refus manuel par un résultat réellement livré.
- **Légende proposée** 3/3 Fanta livrés, affectations relevées : R002, R003, R004. Aucune à R001.

## 05_Algorithmique_Navigation

Navigation A* avant et après obstruction, plus une recharge observée au Lab.

### A* avant modification du plan

- **Fichier** [01_Astar_trajet_avant_obstacle.png](../05_Algorithmique_Navigation/01_Astar_trajet_avant_obstacle.png) · [WebP](../05_Algorithmique_Navigation/01_Astar_trajet_avant_obstacle.webp)
- **Contexte** Navigation A* avant et après obstruction, plus une recharge observée au Lab.
- **Manipulation** Affecter R001 à un prélèvement au rayon E-8 et afficher son itinéraire.
- **Résultat observé** Au tick 1, le trajet restant contient la cellule colonne 7, ligne 7, avant la pose de l’obstacle.
- **Intérêt portfolio** Établir le plan de référence.
- **Légende proposée** Au tick 1, le trajet restant contient la cellule colonne 7, ligne 7, avant la pose de l’obstacle.

### A* recalcule un détour

- **Fichier** [02_Astar_detour_apres_obstacle.png](../05_Algorithmique_Navigation/02_Astar_detour_apres_obstacle.png) · [WebP](../05_Algorithmique_Navigation/02_Astar_detour_apres_obstacle.webp)
- **Contexte** Navigation A* avant et après obstruction, plus une recharge observée au Lab.
- **Manipulation** Poser l’obstacle sur le trajet par l’éditeur, puis reprendre la même mission.
- **Résultat observé** L’ancien itinéraire traverse la case obstruée. Le nouveau trajet l’évite et vise la même destination.
- **Intérêt portfolio** Prouver l’effet d’un changement d’infrastructure sur la navigation.
- **Légende proposée** L’ancien itinéraire traverse la case obstruée. Le nouveau trajet l’évite et vise la même destination.

### Poursuite de mission après détour

- **Fichier** [03_Poursuite_apres_recalcul.png](../05_Algorithmique_Navigation/03_Poursuite_apres_recalcul.png) · [WebP](../05_Algorithmique_Navigation/03_Poursuite_apres_recalcul.webp)
- **Contexte** Navigation A* avant et après obstruction, plus une recharge observée au Lab.
- **Manipulation** Observer le même robot après son détour jusqu’au prélèvement.
- **Résultat observé** R001 a prélevé une unité et poursuit la même commande avec le colis à bord.
- **Intérêt portfolio** Vérifier que le détour permet réellement d’atteindre la source.
- **Légende proposée** R001 a prélevé une unité et poursuit la même commande avec le colis à bord.

### Recharge effective

- **Fichier** [04_Station_recharge_en_service.png](../05_Algorithmique_Navigation/04_Station_recharge_en_service.png) · [WebP](../05_Algorithmique_Navigation/04_Station_recharge_en_service.webp)
- **Contexte** Navigation A* avant et après obstruction, plus une recharge observée au Lab.
- **Manipulation** Demander une recharge et attendre l’état Recharge.
- **Résultat observé** La station est occupée et le robot est observé en recharge.
- **Intérêt portfolio** Montrer l’infrastructure réellement mobilisée.
- **Légende proposée** La station est occupée et le robot est observé en recharge.

## 06_Lab_Incidents

Visite guidée puis expérimentation libre, scénario isolé de pannes et correction.

### Configurer la panne avant prélèvement

- **Fichier** [01_Configurer_panne_avant_prelevement.png](../06_Lab_Incidents/01_Configurer_panne_avant_prelevement.png) · [WebP](../06_Lab_Incidents/01_Configurer_panne_avant_prelevement.webp)
- **Contexte** Visite guidée puis expérimentation libre, scénario isolé de pannes et correction.
- **Manipulation** Arrêter la démo avant le prélèvement, puis choisir le robot concerné dans le Lab.
- **Résultat observé** R001 a la mission O055 et ne porte aucun colis.
- **Intérêt portfolio** Établir la condition de départ et les types d’incident.
- **Légende proposée** R001 a la mission O055 et ne porte aucun colis.

### Panne avant prélèvement

- **Fichier** [02_Panne_sans_colis_reservation_liberee.png](../06_Lab_Incidents/02_Panne_sans_colis_reservation_liberee.png) · [WebP](../06_Lab_Incidents/02_Panne_sans_colis_reservation_liberee.webp)
- **Contexte** Visite guidée puis expérimentation libre, scénario isolé de pannes et correction.
- **Manipulation** Déclencher la panne sur le robot à vide.
- **Résultat observé** Le diagnostic affiche la panne, l’absence de colis et la libération de la réservation.
- **Intérêt portfolio** Montrer la règle qui permet une réaffectation sans perte de stock.
- **Légende proposée** Le diagnostic affiche la panne, l’absence de colis et la libération de la réservation.

### Réparation et résolution

- **Fichier** [03_Panne_resolue_apres_reparation.png](../06_Lab_Incidents/03_Panne_resolue_apres_reparation.png) · [WebP](../06_Lab_Incidents/03_Panne_resolue_apres_reparation.webp)
- **Contexte** Visite guidée puis expérimentation libre, scénario isolé de pannes et correction.
- **Manipulation** Réparer le robot depuis son diagnostic.
- **Résultat observé** L’incident est résolu et le budget a diminué de 90 crédits.
- **Intérêt portfolio** Montrer l’effet de l’action corrective.
- **Légende proposée** L’incident est résolu et le budget a diminué de 90 crédits.

### Panne après prélèvement

- **Fichier** [04_Immobilisation_avec_colis.png](../06_Lab_Incidents/04_Immobilisation_avec_colis.png) · [WebP](../06_Lab_Incidents/04_Immobilisation_avec_colis.webp)
- **Contexte** Visite guidée puis expérimentation libre, scénario isolé de pannes et correction.
- **Manipulation** Immobiliser le robot pendant son transport, après la première réparation.
- **Résultat observé** R001 reste en panne avec son colis sécurisé et sa mission O071.
- **Intérêt portfolio** Comparer avec la libération de mission du robot à vide.
- **Légende proposée** R001 reste en panne avec son colis sécurisé et sa mission O071.

### Réparation avec colis sécurisé

- **Fichier** [05_Reparation_et_colis_conserve.png](../06_Lab_Incidents/05_Reparation_et_colis_conserve.png) · [WebP](../06_Lab_Incidents/05_Reparation_et_colis_conserve.webp)
- **Contexte** Visite guidée puis expérimentation libre, scénario isolé de pannes et correction.
- **Manipulation** Réparer le robot immobilisé alors qu’il porte une unité.
- **Résultat observé** La réparation conserve le colis, la mission reste affectée et le robot repasse en transport.
- **Intérêt portfolio** Illustrer la continuité d’une opération critique.
- **Légende proposée** La réparation conserve le colis, la mission reste affectée et le robot repasse en transport.

### Batterie critique et diagnostic

- **Fichier** [06_Batterie_critique_diagnostic.png](../06_Lab_Incidents/06_Batterie_critique_diagnostic.png) · [WebP](../06_Lab_Incidents/06_Batterie_critique_diagnostic.webp)
- **Contexte** Visite guidée puis expérimentation libre, scénario isolé de pannes et correction.
- **Manipulation** Programmer une batterie à 10 % sur un robot disponible.
- **Résultat observé** Le diagnostic expose le niveau critique et l’action de recharge.
- **Intérêt portfolio** Montrer un incident opérationnel différent de la panne.
- **Légende proposée** Le diagnostic expose le niveau critique et l’action de recharge.

## 07_Arena_Strategies

Duels de la campagne sur copies indépendantes de la même situation initiale.

### Conditions communes du duel

- **Fichier** [01_Conditions_et_strategies_Sprint_Priority.png](../07_Arena_Strategies/01_Conditions_et_strategies_Sprint_Priority.png) · [WebP](../07_Arena_Strategies/01_Conditions_et_strategies_Sprint_Priority.webp)
- **Contexte** Sprint / Priority First, scénario urgent, 100 commandes, 60 secondes simulées.
- **Manipulation** Configurer le scénario urgences et les équipes A/B.
- **Résultat observé** Les cartes ont les mêmes conditions initiales. Les stratégies sont sélectionnées indépendamment.
- **Intérêt portfolio** Expliquer la comparaison contrôlée.
- **Légende proposée** Les cartes ont les mêmes conditions initiales. Les stratégies sont sélectionnées indépendamment.

### Duel en cours, deux entrepôts

- **Fichier** [02_Duel_urgences_en_cours.png](../07_Arena_Strategies/02_Duel_urgences_en_cours.png) · [WebP](../07_Arena_Strategies/02_Duel_urgences_en_cours.webp)
- **Contexte** Sprint / Priority First, scénario urgent, 100 commandes, 60 secondes simulées.
- **Manipulation** Observer les deux simulations jusqu’à mi-parcours puis figer le tick commun.
- **Résultat observé** Pause d’observation au tick 69, 34.5 secondes simulées, avec les statistiques des deux équipes.
- **Intérêt portfolio** Mettre en valeur les opérations et les indicateurs synchronisés.
- **Légende proposée** Pause d’observation au tick 69, 34.5 secondes simulées, avec les statistiques des deux équipes.

### Rapport — Sprint / Priority First

- **Fichier** [03_Rapport_urgences.png](../07_Arena_Strategies/03_Rapport_urgences.png) · [WebP](../07_Arena_Strategies/03_Rapport_urgences.webp)
- **Contexte** Sprint / Priority First, scénario urgent, 100 commandes, 60 secondes simulées.
- **Manipulation** Laisser les deux équipes atteindre l’horizon, puis lire le rapport final.
- **Résultat observé** PRIORITY FIRST remporte ce scénario. Terminées 30 / 32, urgentes 0 / 32, énergie 72.6 unités / 69.9 unités, Jain 98.7 % / 99.2 %.
- **Intérêt portfolio** Interpréter les écarts mesurés dans les conditions affichées.
- **Légende proposée** PRIORITY FIRST remporte ce scénario. Terminées 30 / 32, urgentes 0 / 32, énergie 72.6 unités / 69.9 unités, Jain 98.7 % / 99.2 %.

### Rapport — Sprint / Eco Drive

- **Fichier** [04_Rapport_energie_Sprint_Eco.png](../07_Arena_Strategies/04_Rapport_energie_Sprint_Eco.png) · [WebP](../07_Arena_Strategies/04_Rapport_energie_Sprint_Eco.webp)
- **Contexte** Sprint / Eco Drive, scénario energy, 50 commandes, 120 secondes simulées.
- **Manipulation** Laisser les deux équipes atteindre l’horizon, puis lire le rapport final.
- **Résultat observé** SPRINT remporte ce scénario. Terminées 18 / 11, urgentes 7 / 5, énergie 171.4 unités / 200.6 unités, Jain 94.0 % / 90.6 %.
- **Intérêt portfolio** Interpréter les écarts mesurés dans les conditions affichées.
- **Légende proposée** SPRINT remporte ce scénario. Terminées 18 / 11, urgentes 7 / 5, énergie 171.4 unités / 200.6 unités, Jain 94.0 % / 90.6 %.

### Rapport — Smart Balance / Battery Guardian

- **Fichier** [05_Rapport_autonomie_Balance_Guardian.png](../07_Arena_Strategies/05_Rapport_autonomie_Balance_Guardian.png) · [WebP](../07_Arena_Strategies/05_Rapport_autonomie_Balance_Guardian.webp)
- **Contexte** Smart Balance / Battery Guardian, scénario batteries, 50 commandes, 120 secondes simulées.
- **Manipulation** Laisser les deux équipes atteindre l’horizon, puis lire le rapport final.
- **Résultat observé** SMART BALANCE remporte ce scénario. Terminées 26 / 25, urgentes 8 / 8, énergie 127.9 unités / 122.5 unités, Jain 92.0 % / 92.5 %.
- **Intérêt portfolio** Interpréter les écarts mesurés dans les conditions affichées.
- **Légende proposée** SMART BALANCE remporte ce scénario. Terminées 26 / 25, urgentes 8 / 8, énergie 127.9 unités / 122.5 unités, Jain 92.0 % / 92.5 %.

### Rapport — Sprint / Fleet Fairness

- **Fichier** [06_Rapport_equite_Sprint_Fairness.png](../07_Arena_Strategies/06_Rapport_equite_Sprint_Fairness.png) · [WebP](../07_Arena_Strategies/06_Rapport_equite_Sprint_Fairness.webp)
- **Contexte** Sprint / Fleet Fairness, scénario fleet, 100 commandes, 300 secondes simulées.
- **Manipulation** Laisser les deux équipes atteindre l’horizon, puis lire le rapport final.
- **Résultat observé** SPRINT remporte ce scénario. Terminées 100 / 100, urgentes 41 / 41, énergie 184.9 unités / 193.6 unités, Jain 99.8 % / 99.7 %.
- **Intérêt portfolio** Interpréter les écarts mesurés dans les conditions affichées.
- **Légende proposée** SPRINT remporte ce scénario. Terminées 100 / 100, urgentes 41 / 41, énergie 184.9 unités / 193.6 unités, Jain 99.8 % / 99.7 %.

### Répartition du travail par robot

- **Fichier** [07_Repartition_des_missions_par_robot.png](../07_Arena_Strategies/07_Repartition_des_missions_par_robot.png) · [WebP](../07_Arena_Strategies/07_Repartition_des_missions_par_robot.webp)
- **Contexte** Sprint / Fleet Fairness, scénario fleet, 100 commandes, 300 secondes simulées.
- **Manipulation** Déplier le détail de la distribution.
- **Résultat observé** Le tableau affiche affectations, livraisons, temps en mission et distance par robot.
- **Intérêt portfolio** Expliquer le calcul et les limites de l’équité agrégée.
- **Légende proposée** Le tableau affiche affectations, livraisons, temps en mission et distance par robot.

### Rapport — Priority First / Priority First

- **Fichier** [08_Rapport_strategies_identiques.png](../07_Arena_Strategies/08_Rapport_strategies_identiques.png) · [WebP](../07_Arena_Strategies/08_Rapport_strategies_identiques.webp)
- **Contexte** Priority First / Priority First, scénario urgent, 25 commandes, 60 secondes simulées.
- **Manipulation** Laisser les deux équipes atteindre l’horizon, puis lire le rapport final.
- **Résultat observé** Égalité sur les critères de résultat. Terminées 25 / 25, urgentes 8 / 8, énergie 55.8 unités / 55.8 unités, Jain 99.2 % / 99.2 %. Le rejeu reproduit toutes les lignes du rapport à l’identique.
- **Intérêt portfolio** Interpréter les écarts mesurés dans les conditions affichées.
- **Légende proposée** Égalité sur les critères de résultat. Terminées 25 / 25, urgentes 8 / 8, énergie 55.8 unités / 55.8 unités, Jain 99.2 % / 99.2 %. Le rejeu reproduit toutes les lignes du rapport à l’identique.

## 08_Analytics_Data

Démo guidée et lot de 45 commandes ajouté dans SWARM Lab.

### Analytics après une charge réelle

- **Fichier** [01_Analytics_apres_charge_reelle.png](../08_Analytics_Data/01_Analytics_apres_charge_reelle.png) · [WebP](../08_Analytics_Data/01_Analytics_apres_charge_reelle.webp)
- **Contexte** Démo guidée et lot de 45 commandes ajouté dans SWARM Lab.
- **Manipulation** Laisser traiter la charge de la démo et du Lab, puis ouvrir Analytics.
- **Résultat observé** 25 commandes complètes, 8 relevés historiques, 634 m simulés et 5240 crédits de recettes.
- **Intérêt portfolio** Valoriser agrégats, séries temporelles et provenance des KPI.
- **Légende proposée** 25 commandes complètes, 8 relevés historiques, 634 m simulés et 5240 crédits de recettes.

### Journal opérationnel de simulation

- **Fichier** [02_Journal_evenements_operationnels.png](../08_Analytics_Data/02_Journal_evenements_operationnels.png) · [WebP](../08_Analytics_Data/02_Journal_evenements_operationnels.webp)
- **Contexte** Démo guidée et lot de 45 commandes ajouté dans SWARM Lab.
- **Manipulation** Ouvrir Événements après la charge.
- **Résultat observé** Le journal montre l’activité réelle du moteur sous forme de décisions et de livraisons horodatées.
- **Intérêt portfolio** Relier les agrégats au suivi opérationnel.
- **Légende proposée** Le journal montre l’activité réelle du moteur sous forme de décisions et de livraisons horodatées.

## 09_Copilot

Copilot local à intentions prédéfinies, sur un inventaire de test isolé.

### Recherche locale dans le stock

- **Fichier** [01_Recherche_stock_Copilot.png](../09_Copilot/01_Recherche_stock_Copilot.png) · [WebP](../09_Copilot/01_Recherche_stock_Copilot.webp)
- **Contexte** Copilot local à intentions prédéfinies, sur un inventaire de test isolé.
- **Manipulation** Demander où se trouve Coca-Cola.
- **Résultat observé** Le Copilot renvoie le rayon A-1 et la quantité disponible.
- **Intérêt portfolio** Montrer une interrogation des données courantes sans service distant.
- **Légende proposée** Le Copilot renvoie le rayon A-1 et la quantité disponible.

### Aperçu avant mutation

- **Fichier** [02_Apercu_commande_avant_confirmation.png](../09_Copilot/02_Apercu_commande_avant_confirmation.png) · [WebP](../09_Copilot/02_Apercu_commande_avant_confirmation.webp)
- **Contexte** Copilot local à intentions prédéfinies, sur un inventaire de test isolé.
- **Manipulation** Demander une commande urgente de 5 COCA depuis A-1.
- **Résultat observé** Le Copilot demande une confirmation avant d’exécuter.
- **Intérêt portfolio** Valoriser la séparation analyse, confirmation, exécution.
- **Légende proposée** Le Copilot demande une confirmation avant d’exécuter.

### Commande confirmée

- **Fichier** [03_Commande_Copilot_confirmee.png](../09_Copilot/03_Commande_Copilot_confirmee.png) · [WebP](../09_Copilot/03_Commande_Copilot_confirmee.webp)
- **Contexte** Copilot local à intentions prédéfinies, sur un inventaire de test isolé.
- **Manipulation** Confirmer explicitement l’opération.
- **Résultat observé** L’interface confirme l’exécution réelle dans le moteur.
- **Intérêt portfolio** Relier l’intention textuelle et le flux métier normal.
- **Légende proposée** L’interface confirme l’exécution réelle dans le moteur.

### Demande ambiguë refusée

- **Fichier** [04_Demande_ambigue_refusee.png](../09_Copilot/04_Demande_ambigue_refusee.png) · [WebP](../09_Copilot/04_Demande_ambigue_refusee.webp)
- **Contexte** Copilot local à intentions prédéfinies, sur un inventaire de test isolé.
- **Manipulation** Envoyer une instruction sans produit ni quantité.
- **Résultat observé** Le parseur explique le refus et ne propose aucune confirmation.
- **Intérêt portfolio** Montrer une limite explicite du parseur d’intentions.
- **Légende proposée** Le parseur explique le refus et ne propose aucune confirmation.

### Disponibilité de la flotte

- **Fichier** [05_Robots_disponibles_Copilot.png](../09_Copilot/05_Robots_disponibles_Copilot.png) · [WebP](../09_Copilot/05_Robots_disponibles_Copilot.webp)
- **Contexte** Copilot local à intentions prédéfinies, sur un inventaire de test isolé.
- **Manipulation** Interroger le Copilot Robots sur les agents disponibles.
- **Résultat observé** La réponse liste les codes de robots et leurs batteries.
- **Intérêt portfolio** Montrer le second contexte du même parseur local.
- **Légende proposée** La réponse liste les codes de robots et leurs batteries.

## 10_Configuration_Environnement

Essais de vue et d’aménagement, stockage local réservé au contexte de campagne.

### Vue immersive

- **Fichier** [01_Vue_immersive.png](../10_Configuration_Environnement/01_Vue_immersive.png) · [WebP](../10_Configuration_Environnement/01_Vue_immersive.webp)
- **Contexte** Essais de vue et d’aménagement, stockage local réservé au contexte de campagne.
- **Manipulation** Activer la vue immersive pendant une mission.
- **Résultat observé** La carte occupe le premier plan et les trajets restent visibles.
- **Intérêt portfolio** Mettre en valeur le rendu SVG et le confort d’observation.
- **Légende proposée** La carte occupe le premier plan et les trajets restent visibles.

### Édition, équipements et budget

- **Fichier** [02_Editeur_amenagement_et_budget.png](../10_Configuration_Environnement/02_Editeur_amenagement_et_budget.png) · [WebP](../10_Configuration_Environnement/02_Editeur_amenagement_et_budget.webp)
- **Contexte** Essais de vue et d’aménagement, stockage local réservé au contexte de campagne.
- **Manipulation** Ajouter un rayonnage, une borne, un dépôt, un obstacle et un robot.
- **Résultat observé** Le plan s’enrichit de quatre équipements et d’un robot. Le budget baisse de 2 790 crédits.
- **Intérêt portfolio** Montrer que l’aménagement a un effet sur le modèle et la comptabilité.
- **Légende proposée** Le plan s’enrichit de quatre équipements et d’un robot. Le budget baisse de 2 790 crédits.

### Paramètres et sauvegarde locale

- **Fichier** [03_Parametres_sauvegarde_et_scenarios.png](../10_Configuration_Environnement/03_Parametres_sauvegarde_et_scenarios.png) · [WebP](../10_Configuration_Environnement/03_Parametres_sauvegarde_et_scenarios.webp)
- **Contexte** Essais de vue et d’aménagement, stockage local réservé au contexte de campagne.
- **Manipulation** Ouvrir les paramètres après sauvegarde.
- **Résultat observé** L’interface expose les actions de sauvegarde, restauration, thème et scénarios.
- **Intérêt portfolio** Montrer les contrôles d’environnement dans un même écran.
- **Légende proposée** L’interface expose les actions de sauvegarde, restauration, thème et scénarios.

### Le même entrepôt en mode clair

- **Fichier** [04_Mode_clair_carte_personnalisee.png](../10_Configuration_Environnement/04_Mode_clair_carte_personnalisee.png) · [WebP](../10_Configuration_Environnement/04_Mode_clair_carte_personnalisee.webp)
- **Contexte** Essais de vue et d’aménagement, stockage local réservé au contexte de campagne.
- **Manipulation** Activer le thème clair et revenir à la carte modifiée.
- **Résultat observé** Les équipements et le budget subsistent dans la variante claire.
- **Intérêt portfolio** Illustrer une variante visuelle à côté de la série principale sombre.
- **Légende proposée** Les équipements et le budget subsistent dans la variante claire.

### Entrepôt restauré en pause

- **Fichier** [05_Sauvegarde_restauree_en_pause.png](../10_Configuration_Environnement/05_Sauvegarde_restauree_en_pause.png) · [WebP](../10_Configuration_Environnement/05_Sauvegarde_restauree_en_pause.webp)
- **Contexte** Essais de vue et d’aménagement, stockage local réservé au contexte de campagne.
- **Manipulation** Recharger la page après sauvegarde manuelle.
- **Résultat observé** L’interface annonce la restauration. Le plan, la flotte et le budget correspondent à l’état sauvegardé.
- **Intérêt portfolio** Démontrer la persistance locale et la maîtrise du redémarrage.
- **Légende proposée** L’interface annonce la restauration. Le plan, la flotte et le budget correspondent à l’état sauvegardé.

## 11_Tests_Validation

Dépôt public et contrôles historiques authentiques, présentés comme extraits de lecture.

### Vitest · validation métier

- **Fichier** [01_Vitest_resultats_archives.png](../11_Tests_Validation/01_Vitest_resultats_archives.png) · [WebP](../11_Tests_Validation/01_Vitest_resultats_archives.webp)
- **Contexte** Capture de lecture dans le navigateur, sans simulation d’un terminal. Extrait texte fourni dans Sources/.
- **Manipulation** Lire la source archivée et présenter le texte dans un lecteur clairement identifié.
- **Résultat observé** 9 suites et 113 tests réussis · exécution archivée du 9 octobre 2026.
- **Intérêt portfolio** Documenter un résultat ou un élément technique authentique.
- **Légende proposée** 9 suites et 113 tests réussis · exécution archivée du 9 octobre 2026.

### Playwright · parcours Chromium

- **Fichier** [02_Playwright_resultats_archives.png](../11_Tests_Validation/02_Playwright_resultats_archives.png) · [WebP](../11_Tests_Validation/02_Playwright_resultats_archives.webp)
- **Contexte** Capture de lecture dans le navigateur, sans simulation d’un terminal. Extrait texte fourni dans Sources/.
- **Manipulation** Lire la source archivée et présenter le texte dans un lecteur clairement identifié.
- **Résultat observé** 30 tests réussis · 3 workers · exécution archivée du 9 octobre 2026.
- **Intérêt portfolio** Documenter un résultat ou un élément technique authentique.
- **Légende proposée** 30 tests réussis · 3 workers · exécution archivée du 9 octobre 2026.

### TypeScript et ESLint

- **Fichier** [03_TypeScript_et_ESLint_archives.png](../11_Tests_Validation/03_TypeScript_et_ESLint_archives.png) · [WebP](../11_Tests_Validation/03_TypeScript_et_ESLint_archives.webp)
- **Contexte** Capture de lecture dans le navigateur, sans simulation d’un terminal. Extrait texte fourni dans Sources/.
- **Manipulation** Lire la source archivée et présenter le texte dans un lecteur clairement identifié.
- **Résultat observé** Le journal d’échec de la première exécution ESLint reste consultable au dépôt. Ce visuel présente la relance réussie.
- **Intérêt portfolio** Documenter un résultat ou un élément technique authentique.
- **Légende proposée** Le journal d’échec de la première exécution ESLint reste consultable au dépôt. Ce visuel présente la relance réussie.

### Build Vite · production statique

- **Fichier** [04_Build_Vite_archive.png](../11_Tests_Validation/04_Build_Vite_archive.png) · [WebP](../11_Tests_Validation/04_Build_Vite_archive.webp)
- **Contexte** Capture de lecture dans le navigateur, sans simulation d’un terminal. Extrait texte fourni dans Sources/.
- **Manipulation** Lire la source archivée et présenter le texte dans un lecteur clairement identifié.
- **Résultat observé** Compilation historique du 9 octobre 2026. La taille des fichiers et gzip sont les mesures rapportées par Vite.
- **Intérêt portfolio** Documenter un résultat ou un élément technique authentique.
- **Légende proposée** Compilation historique du 9 octobre 2026. La taille des fichiers et gzip sont les mesures rapportées par Vite.

### Architecture · fichiers suivis

- **Fichier** [05_Architecture_fichiers_suivis.png](../11_Tests_Validation/05_Architecture_fichiers_suivis.png) · [WebP](../11_Tests_Validation/05_Architecture_fichiers_suivis.webp)
- **Contexte** Capture de lecture dans le navigateur, sans simulation d’un terminal. Extrait texte fourni dans Sources/.
- **Manipulation** Lister les fichiers suivis et sélectionner les chemins représentatifs.
- **Résultat observé** Sélection des points d’entrée et des modules métier, pas une liste exhaustive.
- **Intérêt portfolio** Documenter un résultat ou un élément technique authentique.
- **Légende proposée** Sélection des points d’entrée et des modules métier, pas une liste exhaustive.

### Historique Git · points de restauration

- **Fichier** [06_Historique_Git_versions.png](../11_Tests_Validation/06_Historique_Git_versions.png) · [WebP](../11_Tests_Validation/06_Historique_Git_versions.webp)
- **Contexte** Capture de lecture dans le navigateur, sans simulation d’un terminal. Extrait texte fourni dans Sources/.
- **Manipulation** Consulter les commits et afficher les tags de restauration.
- **Résultat observé** Historique du dépôt local examiné pendant cette campagne. Noms et adresses d’auteur non affichés.
- **Intérêt portfolio** Documenter un résultat ou un élément technique authentique.
- **Légende proposée** Historique du dépôt local examiné pendant cette campagne. Noms et adresses d’auteur non affichés.

### Benchmarks Arena · mesures historiques

- **Fichier** [07_Benchmarks_Arena_archives.png](../11_Tests_Validation/07_Benchmarks_Arena_archives.png) · [WebP](../11_Tests_Validation/07_Benchmarks_Arena_archives.webp)
- **Contexte** Capture de lecture dans le navigateur, sans simulation d’un terminal. Extrait texte fourni dans Sources/.
- **Manipulation** Lire la source archivée et présenter le texte dans un lecteur clairement identifié.
- **Résultat observé** Quatre scénarios archivés en octobre. Les duels de la campagne sont documentés séparément.
- **Intérêt portfolio** Documenter un résultat ou un élément technique authentique.
- **Légende proposée** Quatre scénarios archivés en octobre. Les duels de la campagne sont documentés séparément.
