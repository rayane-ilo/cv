# Portfolio — Rayane EL JOUNAID

Portfolio personnel développé en HTML/CSS/JS vanilla, sans framework.

## Stack

- HTML5, CSS3, JavaScript
- Fonts : DM Mono, Fraunces, Outfit (Google Fonts)
- Thème clair/sombre (toggle natif)

## Structure

```
cv/
├── index.html      # Page principale
├── styles.css      # Styles
├── script.js       # Interactions (scroll, thème, animations)
├── favicon.svg     # Icône de l'onglet
└── preview.png     # Image d'aperçu pour le partage
```

## Sections

1. **Profil** — Résumé et stats clés
2. **Parcours** — Expériences professionnelles (Algorel, Brico Dépôt, Toshiba, Bonne Étoile)
3. **Stack technique** — Langages, BI, bases de données, Python libs, Data Management, DevOps
4. **Projets** — Pipelines ETL (Open Food Facts, Météo, Crypto/CoinGecko)
5. **Formation** — Master MéDAS CNAM, Licence Informatique, BTS SIO

## Projets mis en avant

| Projet | Stack | Lien |
|--------|-------|------|
| ETL Open Food Facts → PostgreSQL | Python, Pandas, SQLAlchemy, PostgreSQL, pytest | [GitHub](https://github.com/rayane-ilo/etl-openfoodfacts) |
| ETL Météo → PostgreSQL | Python, Pandas, SQLAlchemy, PostgreSQL, pytest | [GitHub](https://github.com/rayane-ilo/etl-meteo) |
| ETL Crypto — API CoinGecko | Python, Pandas, CoinGecko API, Jupyter, pytest | [GitHub](https://github.com/rayane-ilo/etl-crypto) |

## Lancer en local

Aucune dépendance, aucun build requis : ouvrir `index.html` dans un navigateur, ou lancer un serveur local :

```bash
python3 -m http.server
```

Puis ouvrir <http://localhost:8000>.
