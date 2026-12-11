# À compléter avant publication

> `lib/site.ts` contient maintenant des **valeurs proposées** (prix, délais, retours, maintenance…). Relis chaque ligne : ce sont des engagements dès la publication. Il reste à fournir : `bookingUrl` (lien Cal.com / Calendly) et `email` (adresse pro).

Tout se règle dans **`lib/site.ts`** (une valeur à `null` est simplement masquée). Prix, délais, délai de réponse et maintenance s'écrivent dans les deux langues, par exemple `{ fr: '1 800 €', en: '€1,800' }` :

- [ ] `email` → ton adresse pro (ex. prenom@obus.company) + `mailProvider`
- [ ] `bookingUrl` → lien Cal.com / Calendly (le bouton devient « Réserver un appel de cadrage »)
- [ ] `scopingCallIsFree` → `true` seulement si l'appel est vraiment gratuit
- [ ] `replyTime` → délai de réponse réel
- [ ] `prices.*` → prix « à partir de » des 3 offres
- [ ] `delays.*` → délais moyens des 3 offres
- [ ] `revisionRounds`, `clientOwnsCode`, `maintenance`, `copywritingIncluded` → réponses de la FAQ

Projets : **`lib/projects.ts`**
- [ ] vérifier `kind` de chaque projet (`client` / `prototype` / `personal` / `design`) — règle écrite en haut du fichier
- [ ] `featured: true` sur 2 à 3 projets maximum
- [ ] ajouter, quand c'est réel : `role`, `problem`, `result`, `testimonial`
- [ ] ajouter l'image `public/lowforher.jpg` si tu le mets en avant

Légal : **`lib/legal.ts`** → statut, SIRET, adresse, téléphone
Sécurité : **`public/.well-known/security.txt`** → mettre ton nouvel email
Le texte des sections (hero, problème, solution, offres, méthode, FAQ) est dans `components/*-section.tsx`, en FR et EN.

## Adresses par langue (/fr et /en)

- `/` redirige vers `/fr` ou `/en` selon la langue du navigateur (sans cookie). Les anciennes adresses (`/security`, `/legal`) redirigent vers la version dans la langue du visiteur.
- Le bouton FR / EN change d'adresse et garde le visiteur sur la même section.
- Titre, description, aperçu LinkedIn, balises hreflang et plan du site (`/sitemap.xml`) existent dans les deux langues. Modifie-les dans **`lib/seo.ts`**.
- Pour ajouter une langue : ajoute-la dans `lib/locale.ts` et `lib/seo.ts`, puis traduis les composants.
- `public/.well-known/security.txt` : remplace l'email et vérifie que `Canonical:` correspond à ton domaine.
- Après la mise en ligne : dans Google Search Console, envoie `https://www.obus.company/sitemap.xml`.
