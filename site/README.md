# Documentation reader

This static site presents the repository's existing Markdown documentation in English and French. The English pages are loaded from the project README and `docs/`; the French translations are maintained in `content-fr.js`.

## Run locally

From the repository root, start any static file server. For example, with Python installed:

```sh
python -m http.server 8000
```

Then open `http://localhost:8000/site/`. The page uses `fetch()` to read the English Markdown files, so opening `index.html` directly as a `file://` URL is not supported.

## Publish on GitHub Pages

1. In the repository's **Settings → Pages**, choose **Deploy from a branch**.
2. Select the default branch and the repository root (`/`) as the publishing source.
3. Open `https://OWNER.github.io/REPOSITORY/site/`, replacing the placeholders with the account and repository names.

The site detects the `github.io` project path, fetches the canonical English Markdown from `raw.githubusercontent.com`, and links other repository files to GitHub. This is branch-based Pages hosting; no deployment workflow is included. Custom domains do not reveal the repository identity, so set `repositoryRoot`, `repositorySource`, and `markdownSource` explicitly in `site-config.js`.

## Content and behavior

- The language selector switches the interface and documentation, stores the selection when browser storage is available, and adds `?lang=en` or `?lang=fr` to the URL.
- The search field searches all available documentation in the selected language. Use `Ctrl+K` or `Command+K` to focus it.
- The English source documents remain canonical. When they change, update the corresponding French translation in `content-fr.js`.
- The reader uses a small built-in Markdown renderer and no third-party runtime dependencies.
- No application backend, user account, analytics, or external image assets are required.
- `site-config.js` uses `../` for local serving and derives the project base path plus GitHub source URLs for `github.io` project sites.

## Limitations

The site is a documentation reader, not a content editor. Search runs in the current browser session over the six included documents. Links to other repository files open those files directly from the static server.
