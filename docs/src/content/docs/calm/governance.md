---
title: Checking and comparing CALM architectures
description: Compliance checks, reference files, and comparing versions of a CALM architecture.
---

:::note[Not an official CALM tool]
ArchTect is an independent project. It is not an official FINOS or CALM tool, and FINOS does not
endorse it. For the specification and the official tools, see [calm.finos.org](https://calm.finos.org/).
:::

## Compliance

The **Compliance** panel checks the open architecture and lists what it found.

| Check | What it looks at |
|---|---|
| CALM release | The release the file follows, from its `$schema`. A file without one is shown as "inferred": it is checked against the newest release |
| Schema | The file against the CALM release its `$schema` names (1.0 to 1.4). A file without `$schema` is checked against a default release |
| References | Repeated ids, and relationships, flows and options that name a missing node, interface or relationship |
| Patterns | A file that names a pattern in `$schema` is checked against that pattern |
| Controls | Every control, with its result: configurations are checked against their control requirement |
| External references | The pattern and control files the architecture points to, and how many are loaded |

When there is nothing to check, the summary says so ("No pattern defined", "No controls defined") and marks it **None**, which is not the same as **Passed**.

A row selects its node on the diagram when the open view draws it. Schema and reference
findings are errors; limits of the drawing (see the [overview](/calm/)) are warnings.

### Where patterns and requirements come from

- **VS Code:** ArchTect finds the files in your workspace, by relative path, a
  `*url-mapping.json` file, or the `$id` the file declares.
- **Web app:** add them yourself under **Reference files** in the Compliance panel: **Add
  file…** (up to 2 MB in total, kept in the browser) or **Paste text…**.

ArchTect does not fetch anything from the network. A referenced file that cannot be found is
reported as a warning.

### Not checked yet

- Remote patterns and requirements, and CALM Hub.
- A pattern's regular-expression rules, and `uniqueItems` in a control configuration.
- Spectral rules.

## Changes

The **Changes** panel compares the open architecture with another version of it and lists, per
node, connection, flow and control, what was added, removed or changed. It also shows the effect
on the compliance checks.

Choose what to compare with:

- **Compare with last commit** (VS Code).
- **Compare with branch or commit…** (VS Code): a list of the file's branches, tags and commits.
- **Compare with file…** (VS Code and web).
- **Paste text…** (VS Code and web): paste the other version of the JSON.

With **Mark on the diagram** on, added and changed nodes and connections are coloured on the
diagram. Removed items are only listed. Patterns and timelines are not compared.

**Also affected** lists the nodes that were not changed but depend on a node that was changed,
renamed or removed, nearest first. A node depends on another when it connects to it, or when an
actor interacts with it. Click a name to select it on the diagram.

## Impact of a node

Select a node and open **Impact** in the inspector to see what a change to it would touch:

- the nodes that depend on it and the nodes it depends on, through any number of connections;
- where it sits: what it is part of, what is part of it, what hosts it and what it hosts;
- the controls that apply to it, to its connections and to the whole document.

Click a name to select that node. With **Show on the diagram** on, the node is outlined in blue,
the nodes that depend on it in amber and the nodes it depends on in purple, together with the
connections between them.

Connections the diagram cannot draw (a node to itself, to the node it is part of, or to one of its parts) are
listed in the same section under **Not on the diagram**.
