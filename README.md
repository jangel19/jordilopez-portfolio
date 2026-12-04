# Jordi Lopez portfolio

React portfolio for [jordi-lopez.dev](https://jordi-lopez.dev).

```sh
npm ci
npm run dev
npm run build
npm exec vite preview
```

The production build writes prerendered HTML, social metadata, a sitemap, and a custom 404 to `dist/`. The deployment workflow publishes `dist/` from `main` to the `gh-pages` branch. Review on a separate branch.

## GitHub Pages and domain forwarding

GitHub Pages is configured to serve the `gh-pages` branch root, with `jordi-lopez.dev` as the custom domain and HTTPS enforced. The build carries that domain in `public/CNAME`. Keep the domain verified on your GitHub account, and confirm that the home page and a project deep link work over HTTPS after publication. [GitHub Pages custom domain documentation](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)

Public DNS returned NXDOMAIN for `jordisworld.me` and RDAP returned 404 during review. There was no registrar record to confirm. If your registrar account still lists the domain, restore its registration or delegation there before changing any web settings.

Once the canonical site works, configure HTTPS-capable URL forwarding at the old domain’s registrar or redirect host. Choose a permanent HTTP 301 for both the apex and `www`, and preserve the full path and query string. Leave email records in place. Verify both hostnames and test a deep link such as `/projects/owell/?source=old`. GitHub Pages supports the apex and `www` pair of one domain. Forwarding a second registrable domain requires an HTTP redirect service. [GitHub Pages domain troubleshooting](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/troubleshooting-custom-domains-and-github-pages)

If the old host only supports static files, give that domain its own static site with an `index.html` and `404.html` that call `location.replace('https://jordi-lopez.dev' + location.pathname + location.search + location.hash)`. Include an ordinary link to the canonical home page as a fallback. This is a client-side redirect. An HTTP 301 requires a redirect-capable host.

## Optional amber highlights

Add `data-highlight="amber"` to the `<html>` element in `index.html`. It applies `#F5A524` to the hero dot, fault stat numbers, and status pills. Remove the attribute to restore the default periwinkle. For a local browser preview without editing source, run `document.documentElement.dataset.highlight = 'amber'` in DevTools.
