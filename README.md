# ArchTect

**ArchTect** is a visual architecture IDE for **Structurizr DSL**, the **C4 model** and **FINOS CALM**, in the browser and in VS Code. Edit on the diagram or in the code: both stay in sync.

[**Try it in the browser**](https://archstudio.dev) · [**Documentation**](https://archstudio.io) · [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=nicobit.c4archtect) · [Open VSX](https://open-vsx.org/extension/nicobit/c4archtect)

<picture>
  <source media="(prefers-color-scheme: light)" srcset="docs/public/assets/hero/basic-web-app-light.svg">
  <img alt="Landscape view of an Azure web application, exported from ArchTect" src="docs/public/assets/hero/basic-web-app-dark.svg">
</picture>

This repository holds the documentation site, the published themes and icons, and the issue tracker.

## What you can do

- **Model visually or as code.** Changes on the canvas update the DSL, and changes to the DSL update the canvas.
- **Work with C4 views:** system landscape, system context, container, component, dynamic, deployment and filtered views.
- **Edit FINOS CALM architectures** as diagrams and check them against the CALM schemas. The JSON file stays the source of truth.
- **Use icon themes** for Azure, AWS and general architecture elements.
- **Export** to PNG, SVG, PowerPoint, standalone HTML, Mermaid, PlantUML, draw.io and Ilograph.

With **Structurizr DSL** you can also:

- ask the built-in AI chat to model or change your architecture
- generate arc42 documentation from your model
- in VS Code, use the Copilot chat participant and the MCP server for AI agents

![ArchTect with an Azure container view open](docs/public/images/screenshots/editing/azure-theme-icons.png)

## Get started

| Where | How |
|---|---|
| Browser | Open [archstudio.dev](https://archstudio.dev), then create a project or open an example. No install or account. Projects are stored in your browser, so export a copy of anything you want to keep. |
| VS Code | Install the extension, then open a `.dsl` file. For CALM, open a `*.calm.json`, `*.architecture.json` or `architecture.json` file with **ArchTect Diagram (CALM)**. |

The [documentation](https://archstudio.io/getting-started/) covers both, and helps you [choose between Structurizr DSL and CALM](https://archstudio.io/choose-a-format/).

## Icon themes

Add a published theme to a Structurizr DSL workspace:

```dsl
views {
  themes https://archstudio.io/assets/themes/azure/2027.01/theme.json
}
```

| Theme | Address |
|---|---|
| Azure | `https://archstudio.io/assets/themes/azure/2027.01/theme.json` |
| AWS | `https://archstudio.io/assets/themes/aws/2026.12/theme.json` |
| General elements | `https://archstudio.io/assets/themes/icons-base/2026.12/theme.json` |

A published version never changes, so existing diagrams keep their icons.

Color themes are published too, including palettes for CALM node types. For example,
`https://archstudio.io/assets/themes/c4-professional-blue/theme.json` for C4 models and
`https://archstudio.io/assets/themes/calm-professional-blue/theme.json` for CALM. These have no version in
their address, so their colors can change.

## Report an issue or request a feature

Use [GitHub Issues](https://github.com/nicobit/ArchTect/issues) to report a bug, request a feature or ask a question. The templates ask for the information needed to act on a report quickly.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) to change the documentation or a theme. Everyone taking part follows
the [Code of Conduct](CODE_OF_CONDUCT.md). Report security problems privately, as described in
[SECURITY.md](SECURITY.md).

## License

Apache License 2.0: see [LICENSE](LICENSE).

The licence does not cover third-party material in this repository, including the Microsoft Azure and Amazon Web Services icons. See [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).
