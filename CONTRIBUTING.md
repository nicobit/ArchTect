# Contributing to ArchTect

Thank you for helping. This repository holds the documentation site ([archstudio.io](https://archstudio.io)),
the published themes and icons, and the issue tracker.

By taking part you agree to follow the [Code of Conduct](CODE_OF_CONDUCT.md).

## Report a bug or ask for a feature

Use [GitHub Issues](https://github.com/nicobit/ArchTect/issues) and pick a template. This includes problems
in the app and the VS Code extension. For security problems, follow [SECURITY.md](SECURITY.md) instead.

## Change the documentation or a theme

You need Node.js 22.12 or later.

```bash
cd docs
npm ci
npm run dev      # preview while you write
npm run build    # must succeed before you open a pull request
```

| What | Where |
|---|---|
| Documentation pages | `docs/src/content/docs/` |
| Themes | `docs/public/assets/themes/` |
| Icons | `docs/public/assets/icons/` |
| DSL samples | `docs/public/assets/dsl-samples/` |

A folder with a version in its name, such as `azure/2026.12/`, is published and never changes. To update it,
add a new version.

Only add images and icons that you are allowed to share, and record third-party material in
[THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md) and in its copy in `docs/public/`.

## Open a pull request

1. Fork the repository and create a branch from `main`.
2. Keep the change small and about one thing.
3. Open the pull request against `main` and say what changed and why.

A check builds the site for every pull request. Merging into `main` publishes it.

### Previews, for collaborators

A branch of this repository named `feature/<name>` (lowercase letters, digits and hyphens) is published to
`https://archstudio.io/previews/<name>/` each time it is pushed. Pull requests from forks do not get a preview.

## Licence

Contributions are accepted under the [Apache License 2.0](LICENSE).
