# SMARTTONTINE PRO — Production (Firebase)

Même architecture que HARDSOFT MANAGER : connexion réelle (Firebase Authentication), données partagées (Cloud Firestore), droits appliqués côté serveur (`firestore.rules`), journal d'audit, installable (PWA).

## Projet Firebase indépendant

SmartTontine a son **propre projet Firebase**, sans lien avec HARDSOFT : ses propres comptes, sa propre base, ses propres règles et sa propre adresse.

## Mise en ligne

1. Console Firebase (console.firebase.google.com) > **Ajouter un projet** (par exemple `smarttontine`).
2. **Authentication** > Commencer > activer *E-mail/Mot de passe*.
3. **Firestore Database** > Créer une base (mode production).
4. **Paramètres du projet** > Vos applications > icône Web `</>` > enregistrer l'application, puis copier la configuration dans `public/index.html` (constante `cfg`) et le nom du projet dans `.firebaserc`.
5. Firestore > Règles : collez `firestore.rules`, puis Publier.
6. `npm i -g firebase-tools`, `firebase login`, puis `firebase deploy` dans ce dossier. Adresse : `https://smarttontine-e4576.web.app`.
7. Premier administrateur : ouvrez `https://smarttontine-e4576.web.app/?setup`, code d'installation **90FDB7A4BC** (aussi dans `firestore.rules`, ligne `setup ==`), choisissez un mot de passe. Identifiant : `admin`. Possible une seule fois ; changez ensuite le code dans les règles.

## Reprendre une tontine déjà en cours

Onglet **Tontines** (administrateur ou trésorier) :

- **Importer / restaurer un fichier** : sauvegarde JSON de l'ancienne application SmartTontine (chiffrée ou non, mot de passe demandé) ou sauvegarde exportée depuis cette version (Rapports > Sauvegarde JSON). Un récapitulatif s'affiche avant l'import, et rien n'écrase une tontine existante (une tontine du même nom est importée sous « (importée) »).
- **Reprendre une tontine en cours** : saisie manuelle des membres (nom;téléphone;parts), des bénéficiaires déjà passés dans l'ordre, et des membres ayant déjà payé le tour en cours.
- Reprise depuis l'ancienne application : membres, parts, tours clôturés et bénéficiaires, tour en cours avec ses cotisations, pénalité de retard. Non repris : cycles précédents, avances (crédits), échéanciers, lettres.
- Les tours antérieurs sans détail sont comptés comme intégralement payés dans les rapports.

## Fonctionnement

- Rôles : **Administrateur** (tout), **Trésorier** (tontines, membres, cotisations, rapports), **Membre** (sa propre tontine et ses propres cotisations).
- Identifiant libre ou numéro de téléphone, converti en `identifiant@smarttontine.app`.
- L'administrateur crée les comptes (Administration > Nouvel utilisateur) : mot de passe provisoire affiché une seule fois. Un futur membre peut demander un accès depuis la page de connexion.
- Cotisations : encaissement, pénalité de retard automatique après l'échéance, annulation **avec motif et trace** (jamais de suppression), reçu WhatsApp, clôture du tour avec bénéficiaire, ouverture automatique du tour suivant, export CSV.
- Identifiants uniques aléatoires : plus de collision entre deux créations simultanées.

## Non repris de l'ancienne version (à réintégrer si besoin)

Reçus PDF/PNG avec sceau et QR, vérification de reçus, lettres de règlement, échéancier par parts, parts multiples, calendrier des passages, graphiques, sauvegarde chiffrée, PIN local, synchronisation GitHub, import de vos données existantes.

## Avant l'ouverture au public

Activez App Check, changez le code d'installation, ajoutez une réinitialisation de mot de passe (Cloud Function).
