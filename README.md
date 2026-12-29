# PE — Privacy Policy

[Public directory](https://paraelys.github.io/PE_Privacy_Policy/) of privacy policies for ParaElys apps and games.

| Product | Public policy |
| --- | --- |
| Media | https://paraelys.github.io/PE_Privacy_Policy/media-privacy.html |
| Jump of Records | https://paraelys.github.io/PE_Privacy_Policy/jump-of-records-privacy.html |
| Elderdoom | https://paraelys.github.io/PE_Privacy_Policy/elderdoom-privacy.html |
| NOCTHAL | https://paraelys.github.io/PE_Privacy_Policy/nocthal/ |
| Domiternion | https://paraelys.github.io/PE_Privacy_Policy/domiternion/ |

Keep the public filenames stable. The older player-privacy.html link redirects to the Media policy.

## Editing policies

English is the default. A flag and a language code link to the same document in English, Ukrainian, Russian, German, French, Spanish, Italian, Brazilian Portuguese, Polish, Simplified Chinese, Japanese or Korean. Each page contains the full text even when JavaScript is disabled. Choosing a language explicitly saves only the language code in local storage.

Edit the matching paragraphs in all twelve files in `_src/i18n/`. Retain link placeholders and technical identifiers. The project definitions in `_src/build.mjs` specify dates and the positions of section headings. When a policy changes, check the text against the product release, update the date and check any store declarations and in-app links.

Run `node _src/build.mjs` with Node.js 20 or later and commit both the source and the generated static pages. No packages, external fonts, translation APIs or analytics are needed. GitHub Pages serves the published HTML directly.
