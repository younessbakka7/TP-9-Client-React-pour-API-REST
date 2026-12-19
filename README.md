# TP 9 : Client React pour API REST

Ce dépôt contient l'implémentation complète du **TP 9 : Client React pour API REST** (cours *Architecture Microservices : Conception, Déploiement et Orchestration*).

L'objectif de ce TP est de développer une interface client **React** permettant de consommer une **API REST** de gestion de comptes bancaires (`http://localhost:8082/api/comptes`) à l'aide d'**Axios** et de **Bootstrap 5**.

---

## Architecture et Fonctionnement

```mermaid
flowchart LR
    User["Utilisateur / Navigateur"] -->|"http://localhost:3000"| App["App.js (React)"]
    App --> Form["CompteForm.js\n(Ajouter un Compte)"]
    App --> List["CompteList.js\n(Liste des Comptes)"]
    Form -->|"POST /api/comptes\n(Axios + JSON)"| API["API REST Backend\nhttp://localhost:8082/api"]
    List -->|"GET /api/comptes\n(Axios)"| API
    Form -.->|"onCompteAdded (refreshKey)"| List
```

### Endpoints REST consommés

Configuration centralisée dans `src/config.js` (`API_BASE_URL = "http://localhost:8082/api"`) :

| Méthode HTTP | Endpoint | Composant | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `${API_BASE_URL}/comptes` | `CompteList` | Récupère et affiche la liste de tous les comptes |
| `POST` | `${API_BASE_URL}/comptes` | `CompteForm` | Ajoute un nouveau compte (`solde`, `dateCreation`, `type`) |

### Structure d'un objet `Compte`

```json
{
  "id": 1,
  "solde": 5400.5,
  "dateCreation": "2026-10-15",
  "type": "COURANT"
}
```

Valeurs possibles pour `type` : `COURANT`, `EPARGNE`.

---

## Structure du Projet

```text
TP-9-Client-React-pour-API-REST/
├── public/
│   └── index.html                 # Page HTML racine de l'application React
├── screenshots/
│   ├── 01-liste-comptes.png       # Affichage initial (formulaire + liste des comptes)
│   ├── 02-formulaire-rempli.png   # Saisie d'un nouveau compte dans le formulaire
│   └── 03-compte-ajoute.png       # Confirmation et rafraîchissement automatique du tableau
├── src/
│   ├── components/
│   │   ├── CompteForm.js          # Formulaire d'ajout de compte (POST)
│   │   └── CompteList.js          # Tableau d'affichage des comptes (GET)
│   ├── App.js                     # Composant principal assemblant le formulaire et la liste
│   ├── config.js                  # URL de base centralisée de l'API REST
│   └── index.js                   # Point d'entrée React + import de Bootstrap CSS
├── .gitignore
├── package.json
└── README.md
```

---

## Corrections et Améliorations Apportées

Par rapport aux extraits bruts de l'énoncé :

1. **Interpolation de `API_BASE_URL`** : remplacement des guillemets simples `'${API_BASE_URL}/comptes'` par des template literals `` `${API_BASE_URL}/comptes` `` dans `CompteList.js` et `CompteForm.js`.
2. **Import manquant** : ajout de `import API_BASE_URL from '../config';` dans `CompteForm.js`.
3. **Rafraîchissement automatique** : passage d'un callback `onCompteAdded` et d'un état `refreshKey` via `App.js` afin de recharger automatiquement la liste des comptes après chaque ajout.
4. **Formulaire contrôlé** : initialisation de `type` à `'COURANT'`, conversion de `solde` en `Number`, champs requis (`required`), réinitialisation après soumission et affichage d'alertes Bootstrap de succès/erreur.
5. **Gestion d'état vide / erreur** : affichage d'un message clair si la liste est vide ou si l'API REST est inaccessible.

---

## Installation et Exécution

### 1. Prérequis
- **Node.js** (version LTS recommandée, testé avec `v22.15.1`)
- **npm** (testé avec `v11.4.2`)
- Un backend REST exposé sur `http://localhost:8082/api/comptes` (avec CORS autorisé pour `http://localhost:3000`)

### 2. Installation des dépendances

```bash
npm install
```

### 3. Lancement en mode développement

```bash
npm start
```

L'application est accessible sur `http://localhost:3000`.

### 4. Build de production

```bash
npm run build
```

Résultat vérifié :

```text
Compiled successfully.

File sizes after gzip:

  67.51 kB  build\static\js\main.6639dec2.js
  31.63 kB  build\static\css\main.8da65424.css
```

---

## Captures d'écran et Tests

> **Note** : Les captures ci-dessous ont été réalisées en testant le build de production React sur `http://localhost:3000` connecté à une API REST locale compatible sur `http://localhost:8082/api/comptes` (`GET` et `POST` avec CORS activé). Aucune erreur console n'a été relevée.

### 1. Écran initial : Formulaire et liste des comptes (`GET /api/comptes`)

Au chargement, `CompteList` interroge `GET http://localhost:8082/api/comptes` et affiche les 3 comptes existants dans un tableau Bootstrap :

![Liste initiale des comptes](screenshots/01-liste-comptes.png)

### 2. Saisie d'un nouveau compte dans le formulaire

Remplissage du formulaire `Ajouter un Compte` (`Solde` : `8500`, `Date de Création` : `12/19/2026`, `Type` : `Épargne`) :

![Formulaire rempli pour ajouter un compte](screenshots/02-formulaire-rempli.png)

### 3. Confirmation et mise à jour automatique (`POST /api/comptes`)

Après validation, la requête `POST /api/comptes` ajoute le compte (ID `4`), affiche l'alerte de confirmation `Compte ajouté`, réinitialise le formulaire et rafraîchit automatiquement la liste :

![Confirmation et liste mise à jour après ajout](screenshots/03-compte-ajoute.png)

---

## Technologies Utilisées

- **React 18** (`react`, `react-dom`, `react-scripts`)
- **Axios** (requêtes HTTP `GET` et `POST`)
- **Bootstrap 5** (mise en forme responsive, formulaire, tableau et alertes)
