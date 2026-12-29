# Adrious website

A one-page website. Plain HTML, CSS and JavaScript, so there is nothing to install or build.

## 1. Check your details

`settings.js` holds your agency name, email addresses and social links.
`inbox` is where contact form messages go. `publicEmail` is the address shown on the page. Leave a social line empty to hide that link.

## 2. Put it online with GitHub Pages

1. Go to https://github.com/new and name the repository. The name becomes part of the web address. Choose **Public** (free accounts need this for Pages).
2. On the new repository's page, choose **uploading an existing file**.
3. Unzip the download, open the folder, and drag everything inside it (including the `fonts` folder) onto the page. `index.html` must be at the top level. Choose **Commit changes**.
4. Open **Settings**, then **Pages**. Under **Build and deployment**, set the source to **Deploy from a branch**, pick `main` and `/ (root)`, and choose **Save**.
5. Your address appears at the top of that page. GitHub says it can take up to 10 minutes.

GitHub's rules say Pages is not for running an online business or a site that is mainly for commercial transactions. This site describes a service and takes no payments, but the rule is worth reading: https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits. The same files work unchanged on any other static host.

## 3. Switch on the contact form

The form uses [FormSubmit](https://formsubmit.co), which is free and needs no account.

1. Once the site is online, fill in the form yourself and send it.
2. FormSubmit emails you a confirmation link. Open it. Check spam if it isn't in your inbox.
3. Send the form again and check that the message arrives.
4. FormSubmit also gives you a random code to use in place of your address. Paste it into `inbox` in `settings.js` so your email isn't readable in the site's files. Earlier versions stay visible in the repository's history.

If you change to a different email address, confirm it again the same way.

## Changing something later

- Words and prices: `index.html`
- Colors: the `:root` line near the top of `styles.css`
- On GitHub, open the file, choose the pencil icon, edit, then commit. The site updates by itself.

Fonts: Archivo and Shantell Sans, both under the SIL Open Font License (see `fonts/`).
