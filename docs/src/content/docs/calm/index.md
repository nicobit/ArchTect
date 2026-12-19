---
title: FINOS CALM in ArchTect
description: Open, draw, edit and check FINOS CALM architectures in ArchTect.
---

:::note[Not an official CALM tool]
ArchTect is an independent project. It is not an official FINOS or CALM tool, and FINOS does not
endorse it. For the specification and the official tools, see [calm.finos.org](https://calm.finos.org/).
:::

[FINOS CALM](https://calm.finos.org/) (Common Architecture Language Model) describes an
architecture as JSON: nodes, the relationships between them, interfaces, controls and
business flows. ArchTect opens a CALM file, draws it, lets you edit it on the diagram, and
checks it against the CALM schemas.

## The CALM file stays the source of truth

ArchTect never keeps a second copy of your architecture.

- Every edit on the diagram or in a panel changes **only the value it is about** in the CALM
  JSON. Key order, indentation and content ArchTect does not know about are kept.
- Look and layout (themes, colours, positions) are **not** CALM, so they are stored beside the
  file in a layout file (`x.calm.json.layout.json` in VS Code, browser storage in the web app).
  They never change the CALM text.
- You can type in the **CALM JSON** pane too. The text is applied once it is valid CALM.

:::note
AI chat, Copilot and MCP work with Structurizr DSL only.
:::

## Start

**In the browser**

1. Open the web app and choose **New project** with the format **CALM**, or open the
   **Examples** tab and pick one marked **CALM**.
2. Or choose **New project** and open a CALM file from your computer in the same dialog.

**In VS Code**

- Open a `*.calm.json` or `*.architecture.json` file with **Open With → ArchTect Diagram (CALM)**.
- Run **ArchTect: New CALM Architecture** to start a new file.

## Architecture Explorer

A CALM project can open on **Architecture Explorer**, a view of the whole architecture that you
open level by level. Select **+** on a container to see what is inside it, and **−** to close it.

## What you get

| Where | What it is for |
|---|---|
| Diagram | The architecture, drawn. Select, move, connect, nest and deploy nodes |
| Inspector | A node's or connection's fields: name, description, node type, protocol, interfaces |
| **CALM JSON** pane | The file itself |
| **Node Types** | The vocabulary of this architecture: icon, shape and colours per node type |
| **Flows** | Business flows and their steps; play a flow step by step or show it as a sequence diagram |
| **Options** | The choices in the architecture and their decisions |
| **Document** | Controls, metadata and ADR links of the whole architecture |
| **Compliance** | Schema, reference, pattern and control checks, with the result for every control |
| **Changes** | Compare this architecture with another version of it |

New to CALM in ArchTect? Start with [Your first CALM architecture](/calm/first-architecture/).

See [Editing a CALM architecture](/calm/editing/) and [Checking and comparing](/calm/governance/).

## How it is drawn

ArchTect draws CALM through its existing diagram engine, which thinks in C4 levels. That
gives you its layouts, exports and view tools for CALM too, but it has consequences:

- A node's own type is shown on the diagram (`[Actor]`, `[Service]`, `[Database]`); the C4 kind
  it is drawn as is not.
- Nodes can be nested with `composed-of`. **Only three levels** are drawn; deeper nodes are
  flattened onto the third level, with a warning.
- A node that belongs to two containers is drawn under the **first** one, with a warning.
- Actors cannot be placed inside another node.
- Several connections with the same source, destination and description are merged into one,
  with a warning. Connections that differ in description or protocol stay separate, but are
  drawn on the same line, so their labels can overprint.
- A connection between a node and its own parent or child is not drawn, with a warning.

None of these change your file. They only limit what the diagram shows. The full list is in
the [reference](/calm/reference/).
