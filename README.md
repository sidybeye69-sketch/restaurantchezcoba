# Site simple — Chez COBA

Version statique du site, en HTML/CSS/JavaScript natif, sans framework ni dépendance.
L'application TanStack Start du projet reste inchangée dans `../chez-coba-table-and-tales/`.

## Fichiers

- `index.html` — structure des pages (accueil, menu, à propos, galerie, avis, contact).
- `styles.css` — styles, thème et mise en page responsive.
- `script.js` — menu filtrable/recherche, fenêtre de détail des plats, menu mobile, animations et formulaire de démonstration.
- `assets/` — images copiées depuis l'application principale.

## Ouvrir le site

Ouvrez `index.html` directement dans un navigateur.

Pour le servir sur HTTP (recommandé pour les iframes et le chargement des images) :

```sh
<<<<<<< HEAD
=======
cd site-simple
>>>>>>> 83664e8 (.resto)
npx serve .
```

Le formulaire de cette version est une démonstration : il n'envoie aucune donnée.
Les réservations réelles passent par l'application principale et Supabase.
