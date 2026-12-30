# MackSims

MackSims builds games and software for bars, photographers and fishing crews. [Play a question of Pour Guess](https://pourguess.com/#demo) or [browse the studio’s apps](https://www.macksims.com/products/).

## Where to work

- [public-site/public](public-site/public) contains the studio website, product pages, beta signup and support information.
- [public-site/netlify](public-site/netlify) contains the site’s functions and database files.
- [apps](apps) contains app projects and older prototypes. CoachCore, MotoCrew and FairShare are retired. Keep them out of the beta listings.
- [docs](docs) contains studio planning and publishing notes.

## Check the website

From `public-site/`, run `npm ci`, then `npm test` and `npm run build`. The build checks TypeScript. Netlify serves the files in `public/` directly.

For a local look at the pages, run `python3 -m http.server 8000 --directory public` from the same directory and open [localhost:8000](http://localhost:8000). The static server does not run Netlify functions or accept beta signups.
