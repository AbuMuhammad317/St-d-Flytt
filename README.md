# Städ & Flytt — webbplats

En snabb, sökmotoroptimerad och säker statisk webbplats för flytt- och städtjänster. Byggd i ren HTML/CSS/JS — inga ramverk, inga byggsteg, inga externa beroenden.

## Sidor

| Sida | Fil | Innehåll |
|------|-----|----------|
| Hem | `index.html` | Hero, tjänsteöversikt, process, FAQ |
| Tjänster | `tjanster.html` | Flytthjälp, flyttstädning, hemstädning |
| Om oss | `om-oss.html` | Företagsinfo, värderingar |
| Kontakt | `kontakt.html` | Offertformulär + direktkontakt |
| 404 | `404.html` | Egen felsida |

## Prestanda

- **Inga externa beroenden** — inga ramverk, CDN-typsnitt eller spårningsskript. Systemtypsnitt används.
- **Minimal vikt** — en liten CSS-fil, ett litet JS-skript (laddas med `defer`), inline-SVG i stället för bildfiler.
- **Cachning** — långlivad cache för CSS/JS, `must-revalidate` för HTML (via `_headers`/`.htaccess`).
- **Komprimering** — gzip/deflate aktiveras i `.htaccess` för Apache-värdar; Netlify/Cloudflare komprimerar automatiskt.

## SEO

- Unika `<title>` och `meta description` per sida, `canonical`-länkar och Open Graph-taggar.
- Strukturerad data (JSON-LD): `MovingCompany` på startsidan, `BreadcrumbList` och `ContactPage` på undersidor.
- `sitemap.xml` + `robots.txt`.
- Semantisk HTML (`header`/`nav`/`main`/`article`/`footer`), `lang="sv"`, tillgänglighetsdetaljer (skip-länk, `aria`-attribut).

## Säkerhet

- **Content-Security-Policy** (endast `'self'`, inga inline-skript), `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `HSTS`, `COOP`/`CORP`.
- Huvuden levereras via `_headers` (Netlify/Cloudflare Pages) och `.htaccess` (Apache); en CSP-`meta`-tagg finns som reserv i varje sida.
- Kontaktformuläret har honeypot-fält mot spam och klientvalidering. Utan konfigurerad endpoint faller det tillbaka på `mailto:`.
- HTTPS tvingas via `.htaccess`-omdirigering (Apache) respektive plattformsinställning (Netlify m.fl.).

## Driftsättning

Webbplatsen är helt statisk — ladda upp filerna till valfri statisk värd (Netlify, Cloudflare Pages, GitHub Pages, Vercel eller klassiskt webbhotell).

### Anpassa före lansering

1. **Domän**: ersätt `https://www.stadflytt.se/` i alla HTML-filer, `sitemap.xml` och `robots.txt` med er riktiga domän.
2. **Kontaktuppgifter**: ersätt platshållarna `070-000 00 00` och `info@stadflytt.se` överallt.
3. **Formulär-endpoint**: sätt `action`-attributet i `kontakt.html` till er formulärtjänst (t.ex. Formspree) — och lägg till tjänstens domän i CSP:ns `form-action` i så fall.
4. **GitHub Pages**: `_headers`/`.htaccess` ignoreras där; använd en värd som stödjer egna HTTP-huvuden om full säkerhetsprofil önskas (CSP-`meta`-taggen ger grundskydd ändå).

## Lokal utveckling

Ingen byggprocess behövs:

```sh
python3 -m http.server 8000
# öppna http://localhost:8000
```
