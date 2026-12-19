---
title: CALM reference
description: Supported CALM versions, file names, and known limits.
---

:::note[Not an official CALM tool]
ArchTect is an independent project. It is not an official FINOS or CALM tool, and FINOS does not
endorse it. For the specification and the official tools, see [calm.finos.org](https://calm.finos.org/).
:::

## Files

| File | Meaning |
|---|---|
| `*.calm.json`, `architecture.json`, `*.architecture.json` | A CALM architecture, opened with ArchTect |
| `x.calm.json.layout.json` | Look and layout of `x.calm.json` (themes, colours, positions). Not CALM |

The web app also recognises a CALM file by its content, whatever its name.

## CALM versions

Schemas 1.0, 1.1, 1.2, 1.3 and 1.4 are built in. A file is checked against the release its
`$schema` names. The pre-release control requirement schemas `1.0-rc1` and `1.0-rc2` are known too.
ArchTect is an independent editor; it follows the published CALM schemas and does not use the
FINOS command line tool.

## Known limits

| Area | Limit |
|---|---|
| Nesting | Only three levels are drawn; deeper nodes are flattened, with a warning |
| Several containers | A node in two containers is drawn under the first |
| Actors | An actor cannot be inside another node |
| Same connection | Same source, destination and description are merged, with a warning |
| Parent and child | A connection between a node and its own parent or child is not drawn |
| Overlapping labels | Connections between the same two nodes share a line, so labels can overprint |
| Deployment | A third-level component cannot be deployed on its own |
| Interfaces | A connection's interfaces can only be chosen in the JSON |
| Renaming an interface | Connections that use it are not updated; the broken reference is reported |
| Flows | Steps with the same number are not shown as parallel |
| Other files | Renaming a unique ID does not update references from other files |
| Compare | Removed items are listed but not marked on the diagram |
| Remote content | Nothing is fetched from the network |
