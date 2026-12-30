---
title: Editing a CALM architecture
description: What you can create, change and remove in a CALM architecture, and what stays untouched.
---

:::note[Not an official CALM tool]
ArchTect is an independent project. It is not an official FINOS or CALM tool, and FINOS does not
endorse it. For the specification and the official tools, see [calm.finos.org](https://calm.finos.org/).
:::

Everything is one undo step, and every edit keeps references consistent: ids used in
relationships, flows, options and interface lists are updated together.

## Nodes

- **Add** a node from the palette; **delete** it from the diagram or explorer.
- **Name, description and node type** in the Inspector. The node type list offers the values
  of the CALM schema and the types of your own vocabulary (**Node Types** panel); free text is
  accepted.
- **Move into…**, **Move to top level**, or drag in the explorer to change what a node is part
  of (`composed-of`).
- **Change unique ID…** renames the id in every place of the file that refers to it. Saved
  positions and styles follow. References from *other* files are not updated.
- **Copy and paste** (Ctrl+C, Ctrl+V, Ctrl+D) copies a node with all its fields and the
  connections among the copied nodes. The copy is named "<name> copy" and gets new ids,
  including new interface ids. Hosts, flows and appearance are not copied.

## Connections

- Draw a connection between two nodes; change its **source** or **destination**, **swap its
  direction**, or switch between `connects` and `interacts`.
- **Description** and **Protocol** (HTTP, HTTPS, JDBC, mTLS and the other CALM values) are
  edited in the Inspector.
- A connection without a `unique-id` in the file is shown read-only, because there is nothing
  to save it to.

## Interfaces

A node's interfaces (URL, host and port, and the other CALM interface kinds) are edited as a
table. On a connection, the Inspector lets you choose the **Source interfaces** and **Destination interfaces** it uses.

## Deployment

Right-click a node: **Deploy on…** (an existing or a new host), **Move to another host…**, **Remove
from this host**. A node can be deployed in several places and then shows in each. Actors and
third-level components cannot be deployed on their own.

## Flows

The **Flows** panel creates, edits and deletes business flows and their steps (the connection
each step uses, the sequence number and the text). Play a flow step by step on the diagram, or
show it as a sequence diagram.

## Options

The **Options** panel edits the choices of the architecture: each option, its decisions, and
the nodes and relationships each decision includes.

## Controls, metadata and ADRs

- Controls on a node or connection are edited in its Inspector.
- Controls, metadata and ADR links of the **whole** architecture are in the **Document** panel.

## Look and layout

Themes, colours, shapes, icons and manual positions are stored in the layout file (see the
[overview](/calm/)), never in the CALM JSON. Style rules work by node type, so styling the
node type `database` styles every database.

## What is not changed

Anything ArchTect does not edit is kept exactly as it is, including custom properties.
When ArchTect writes a file it also makes sure the result passes `calm validate`: a missing
required description is filled with the name, and blank properties are left out.
