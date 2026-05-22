# Backlog Projet Montréal Airbnb Analyzer

## Épiques
1. 🏗️ **Setup et architecture du projet**
2. 🔍 **Système de scraping des données Airbnb**
3. 💾 **Base de données et stockage**
4. 🎨 **Frontend React - Interface utilisateur**
5. 📊 **Visualisation des données**
6. ⚡ **Performance et optimisation**
7. 🧪 **Tests et qualité**
8. 🚀 **Déploiement et monitoring**

---

## Sprint 1: Setup et architecture (Semaine 1)

### User Stories
- [ ] **US-001**: En tant que développeur, je veux avoir la structure de base du projet React
  - **Tâches**: 
    - Initialiser le projet React avec Create React App ou Vite
    - Configurer la structure des dossiers (components, services, utils, etc.)
    - Mettre en place le système de routing
  - **Priorité**: Haute
  - **Estimation**: 3 points

- [ ] **US-002**: En tant que développeur, je veux avoir les outils de développement configurés
  - **Tâches**:
    - Configurer ESLint et Prettier
    - Mettre en place le hot reload
    - Configurer les variables d'environnement
  - **Priorité**: Haute
  - **Estimation**: 2 points

---

## Sprint 2: Scraping et données (Semaine 2-3)

### User Stories
- [ ] **US-003**: En tant que système, je veux pouvoir scraper les données Airbnb de Montréal
  - **Tâches**:
    - Rechercher l'API ou méthode de scraping pour Airbnb
    - Implémenter le scraper de base
    - Gérer le rate limiting et les blocages
  - **Priorité**: Haute
  - **Estimation**: 8 points

- [ ] **US-004**: En tant que système, je veux extraire les disponibilités des logements
  - **Tâches**:
    - Parser les calendriers de disponibilité
    - Calculer les jours d'ouverture/fermeture
    - Stocker les données de manière structurée
  - **Priorité**: Haute
  - **Estimation**: 5 points

---

## Sprint 3: Backend et base de données (Semaine 3-4)

### User Stories
- [ ] **US-005**: En tant que développeur, je veux avoir une API REST pour servir les données
  - **Tâches**:
    - Créer les endpoints API (GET /listings, GET /listings/:id, etc.)
    - Implémenter la pagination
    - Ajouter le caching des réponses
  - **Priorité**: Haute
  - **Estimation**: 5 points

- [ ] **US-006**: En tant que système, je veux stocker les données de manière persistante
  - **Tâches**:
    - Configurer la base de données (PostgreSQL/MongoDB)
    - Créer le schéma des données
    - Implémenter les migrations
  - **Priorité**: Haute
  - **Estimation**: 3 points

---

## Sprint 4: Frontend - Interface de base (Semaine 4-5)

### User Stories
- [ ] **US-007**: En tant qu'utilisateur, je veux voir une liste des logements Airbnb
  - **Tâches**:
    - Créer le composant de liste des logements
    - Afficher les informations de base (titre, prix, quartier)
    - Implémenter la pagination côté client
  - **Priorité**: Haute
  - **Estimation**: 5 points

- [ ] **US-008**: En tant qu'utilisateur, je veux voir le nombre de jours d'ouverture pour chaque logement
  - **Tâches**:
    - Ajouter la colonne "jours d'ouverture" dans la liste
    - Créer un indicateur visuel (badge, couleur, etc.)
    - Afficher le pourcentage d'occupation
  - **Priorité**: Haute
  - **Estimation**: 3 points

---

## Sprint 5: Fonctionnalités avancées (Semaine 5-6)

### User Stories
- [ ] **US-009**: En tant qu'utilisateur, je veux pouvoir filtrer les logements par quartier
  - **Tâches**:
    - Créer le composant de filtrage
    - Implémenter le filtrage côté client et serveur
    - Ajouter les compteurs de résultats
  - **Priorité**: Moyenne
  - **Estimation**: 3 points

- [ ] **US-010**: En tant qu'utilisateur, je veux pouvoir trier les résultats
  - **Tâches**:
    - Ajouter le tri par prix, disponibilité, quartier
    - Créer l'interface de tri
    - Gérer l'état du tri côté client
  - **Priorité**: Moyenne
  - **Estimation**: 2 points

---

## Sprint 6: Visualisation et UX (Semaine 6-7)

### User Stories
- [ ] **US-011**: En tant qu'utilisateur, je veux voir des graphiques sur les disponibilités
  - **Tâches**:
    - Intégrer une bibliothèque de graphiques (Chart.js, Recharts)
    - Créer des graphiques de tendances
    - Ajouter les statistiques globales
  - **Priorité**: Moyenne
  - **Estimation**: 5 points

- [ ] **US-012**: En tant qu'utilisateur, je veux avoir une carte des logements
  - **Tâches**:
    - Intégrer une API de cartes (Google Maps, Mapbox)
    - Afficher les marqueurs des logements
    - Ajouter les popups d'information
  - **Priorité**: Faible
  - **Estimation**: 8 points

---

## Sprint 7: Performance et optimisation (Semaine 7-8)

### User Stories
- [ ] **US-013**: En tant qu'utilisateur, je veux avoir une application rapide et réactive
  - **Tâches**:
    - Optimiser les requêtes API
    - Implémenter le lazy loading
    - Ajouter le debounce sur les filtres
  - **Priorité**: Moyenne
  - **Estimation**: 3 points

- [ ] **US-014**: En tant qu'utilisateur, je veux que les données se mettent à jour régulièrement
  - **Tâches**:
    - Mettre en place un système de mise à jour automatique
    - Ajouter les indicateurs de fraîcheur des données
    - Implémenter le webhook ou polling
  - **Priorité**: Faible
  - **Estimation**: 5 points

---

## Définition de Done (DoD)
- Code revu et approuvé
- Tests unitaires passés (>80% de coverage)
- Tests d'intégration passés
- Documentation mise à jour
- Pas de bugs critiques
- Performance acceptable (<3s de chargement)
- Responsive design vérifié
- Accessibilité respectée (WCAG 2.1 AA)

---

## Critères de succès du MVP
- [ ] Liste des logements Airbnb à Montréal affichée
- [ ] Nombre de jours d'ouverture visible pour chaque logement
- [ ] Filtrage par quartier fonctionnel
- [ ] Interface responsive
- [ ] Temps de chargement < 3 secondes
- [ ] Pas d'erreurs critiques

---

## Prochaines étapes immédiates
1. **Commencer par le Sprint 1** - Setup du projet React
2. **Rechercher la méthode de scraping** - Investiguer les options pour Airbnb
3. **Définir la stack backend** - Choisir entre les options disponibles
4. **Créer le premier prototype** - Hello World avec liste basique

## Estimation totale: 57 points
**Durée estimée: 8-10 semaines** (avec 2-3 développeurs)