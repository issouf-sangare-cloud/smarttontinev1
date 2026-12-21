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

## Mise à jour : accès membres automatiques et suppression de tontine

- **Ajout d'un membre** : un compte d'accès (espace membre) est créé en même temps. L'identifiant est le numéro de téléphone (sinon le nom), le mot de passe provisoire s'affiche une seule fois avec un bouton WhatsApp. Pour un membre existant ou importé : bouton **Créer l'accès** dans l'onglet Membres.
- **Suppression d'une tontine** (administrateur uniquement) : onglet Tontines > Supprimer, avec saisie du nom pour confirmer. Efface membres, tours, cotisations et accès liés. Un identifiant supprimé reste réservé dans Firebase Authentication (suppression complète possible depuis la console).
- Les règles Firestore autorisent désormais le trésorier à créer des comptes de rôle **Membre** uniquement. Republiez avec `firebase deploy`.

## Mise à jour : plusieurs tontines indépendantes

- **Tableau de bord global** : avec 2 tontines ou plus, la carte « Toutes les tontines » montre pour chacune le tour, le collecté, les retards et un bouton Ouvrir.
- **Trésorier par tontine** : Administration > bouton **Tontines** sur un trésorier. Sans restriction il gère toutes les tontines ; limité, il ne voit et ne modifie que celles cochées et ne peut pas en créer. Appliqué côté serveur (`firestore.rules`, champ `gs`).
- **Membre dans plusieurs tontines** : si un membre ajouté a le même téléphone qu'un membre déjà doté d'un accès dans une autre tontine, la nouvelle tontine est liée à son compte existant (même identifiant et mot de passe). Il passe de l'une à l'autre avec le sélecteur de l'en-tête. La suppression d'une tontine retire seulement ce lien si le compte sert encore ailleurs.
- Republiez les règles : `firebase deploy`.

## Mise à jour : rappels, lettre d'engagement et règlement intérieur

- **Rappels** (administrateur et trésorier) : date limite du tour modifiable, message complémentaire et lien du groupe WhatsApp enregistrés, rappel de groupe (date limite + liste des membres ayant déjà cotisé, sans citer les cotisations en attente), rappel individuel WhatsApp avec le montant restant et la pénalité éventuelle.
- **Règlement** : règlement intérieur automatique (montant, fréquence, pénalité, grâce, gérant, lieu) ou texte libre ; lettre d'engagement personnalisée par membre. Impression / PDF depuis le navigateur.
- **Espace membre** : le membre lit sa lettre et le règlement et appuie sur « J'ai lu et j'accepte » (date enregistrée). Le suivi des acceptations est visible par le trésorier et l'administrateur.
- Republiez les règles : `firebase deploy`.

## Mise à jour : droits définis par l'administrateur

- Administration > **Droits par rôle** : actions autorisées à tous les trésoriers ou à tous les membres. Bouton **Droits** sur un utilisateur : exception qui prime sur le rôle.
- Trésorier : créer/importer une tontine, modifier une tontine (règlement, rappels), ajouter un membre et créer son accès, modifier un membre, encaisser, annuler une cotisation, gérer les tours. Membre : voir ses cotisations, accepter la lettre et le règlement.
- Tout est autorisé par défaut. Les droits sont appliqués par `firestore.rules` (collection `config/perms` et champ `perm` de l'utilisateur) : republiez avec `firebase deploy`.

## Installer l'application (PWA)

- **Android (Chrome)** : ouvrez l'adresse de l'application, puis bouton **Installer** (en-tête ou page de connexion) ou menu ⋮ > Installer l'application.
- **iPhone (Safari)** : Partager > Sur l'écran d'accueil.
- **Ordinateur (Chrome/Edge)** : icône d'installation dans la barre d'adresse.
- Hors ligne : l'application s'ouvre et les données déjà chargées restent consultables (cache Firestore) ; les modifications faites sans réseau partent au retour de la connexion. La première ouverture doit se faire avec du réseau.
- Après chaque mise en ligne, l'application se met à jour à la réouverture (`sw.js` : changez le numéro de version `st-prod-vN`).
