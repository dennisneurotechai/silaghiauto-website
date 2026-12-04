# Silaghi Auto — silaghiauto.ro

Site de prezentare pentru Silaghi Auto S.R.L., școală de șoferi în Cluj-Napoca.
Construit de Neurotech AI.

## Stack

Site static: HTML + CSS + JavaScript vanilla. Fără framework, fără build step.
Găzduit pe Cloudflare Pages, deploy automat la push pe `main`.

## Structură

```
/                          homepage (one-page, cu ancore)
/servicii/categoria-b/     pagină SEO categoria B
/servicii/categoria-a/     pagină SEO categoria A
/servicii/b125/            pagină SEO B125
/blog/                     listă articole
/blog/<slug>/              11 articole SEO
/termeni/                  termeni și condiții
/confidentialitate/        politica de confidențialitate (GDPR)
404.html                   pagină de eroare brandată

style.css                  design system complet
app.js                     navigație, carusel flotă, formular de înscriere
assets/                    logo, flotă, portret, bannere ANPC
sitemap.xml robots.txt     SEO
_headers _redirects        configurare Cloudflare Pages
```

## Deploy

Cloudflare Pages, conectat la acest repo:

- Build command: **niciunul**
- Build output directory: **/**
- Production branch: `main`

Orice push pe `main` declanșează deploy automat.

## Formular de înscriere

La trimitere se deschide WhatsApp cu mesajul precompletat și, în paralel,
pleacă un email prin Web3Forms.

Cheia Web3Forms se pune în `app.js`, în constanta `WEB3FORMS_KEY`.
Până e completată, formularul folosește doar WhatsApp.

Destinatar email: silaghiauto@yahoo.com (de verificat în Web3Forms > Linked Emails).

## De confirmat cu clientul

- „Din 2009" apare în mai multe locuri, dar SILAGHI AUTO S.R.L. e înregistrată
  în 2015 (J12/721/2015).
- Pragul de vechime pentru B125: permis B de 2 sau 3 ani.

## Date firmă

SILAGHI AUTO S.R.L. · CUI 34216891 · J12/721/2015
Sediu social: Str. Observatorului nr. 7, Bl. OS4, Ap. 21, cod 400352, Cluj-Napoca
Punct de lucru: Str. Ion Meșter nr. 3, Cluj-Napoca
