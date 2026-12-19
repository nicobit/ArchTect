---
title: Your first CALM architecture
description: Open a CALM example in the browser app, explore it, edit it and check it.
---

:::note[Not an official CALM tool]
ArchTect is an independent project. It is not an official FINOS or CALM tool, and FINOS does not
endorse it. For the specification and the official tools, see [calm.finos.org](https://calm.finos.org/).
:::

This tutorial uses the **Simple Online Banking** example in the browser app. A customer uses a
web app, which calls an API that keeps accounts in a database.

## 1. Open the example

1. On the home page, open the **Examples** tab.
2. Select **Simple Online Banking**.

You get your own copy of the project. It is saved in this browser only, so
[download](/portal-guide/projects/#saving-and-backups) anything you want to keep.

## 2. Explore the diagram

The project opens on **Architecture Explorer** and shows the customer and the **Online Banking**
system. Select **+** on Online Banking to see the web app, the API and the database inside it.

## 3. Edit a node

1. Select **Banking API**. The Inspector shows its name, description, node type and interfaces.
2. Change the description, then save the change in the Inspector.

## 4. Look at the CALM file

Select **CALM JSON** in the left rail. This is your architecture: the diagram is drawn from it,
and your new description is in the `banking-api` node. You can type here too. The text is
applied once it is valid CALM.

## 5. Check it

Select **Compliance** in the left rail. For this example, **Schema** and **References** pass.
**Pattern** and **Controls** show **None**, because the example defines neither.

## Next steps

- [Editing a CALM architecture](/calm/editing/): add nodes, connections, flows and controls.
- [Checking and comparing](/calm/governance/): compliance checks and version comparison.
