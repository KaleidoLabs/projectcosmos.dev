# Spaces standard

> Version 0.1, draft. A community standard from Project Cosmos, projectcosmos.dev.
>
> © 2026 [Kaleido Labs](https://projectcosmos.dev/kaleido-labs/). Licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Credit: Spaces by Project Cosmos, https://projectcosmos.dev/standards/spaces/.

## Purpose

This standard defines spaces and the metadata used to describe them, so that different applications can recognise and work with the same spaces. A space is a collection of information with a declared purpose, typically a folder.

This standard applies to local file systems and to systems built on them. Applications may also treat other collections, such as database tables, as spaces.

## The space file

`_SPACE.md`

A space may have an optional `_SPACE.md` file at its top level. This file declares the type of the space, and the type determines the space's layout.

- A folder or database table without `_SPACE.md` can still be treated as a space. Without the file, there is simply less information available.
- `_SPACE.md` is the single identity file for every type of space.
- The metadata is YAML front matter at the beginning of the file. Shared fields come first: `type`, then the optional `status`. Fields specific to the space type follow.

## The purpose file

`TELOS.md` or `PURPOSE.md`

Recommended. Every type of space has a file at its top level that says why the space was created and what it is meant to achieve. It is a short statement.

The file is named either `TELOS.md` or `PURPOSE.md`. The two names mean the same thing, and a space has only one of them. Telos is a Greek word for purpose or goal.

## Shared fields

### `type`

Declares what kind of space it is. Examples:

| Value | Meaning |
| --- | --- |
| `product` | A product space. |
| `prototype` | A prototype of a product. This type applies only to product prototypes. |
| `entity` | An organisation or other entity. |
| `website` | A website. |

Other space types may define their own layouts.

### One document for each type

Each space type has its own document, giving its layout, file names and file formats. This document holds only what all types share. The documents for the types above are not published yet.

### `status`

Optional. Describes whether the space is in use.

| Value | Meaning |
| --- | --- |
| `active` | The space is currently being worked on. |
| `dormant` | The space is not currently active, but is kept available to review, to take useful ideas from, or to revive. |
| `retired` | The space is no longer in use. |

`active` and `dormant` apply to any type of space. Changing the status doesn't move, rename or delete the space, so dormant and retired spaces remain available for reference. Status is separate from a product's lifecycle stage.

## Type-specific fields

### Products

An optional `stage` records the product's current lifecycle stage: `Ideation`, `Specification`, `Planning`, `Build`, `Distribution`, `Feedback` or `Retirement`. It is independent of `status`.

### Entities

Entity-specific information, such as domains, follows the shared fields.

## Example

```yaml
---
type: product
status: active
stage: Build
---
```

## Software product spaces

This layout is for software product spaces. It doesn't necessarily apply to every product space.

- A software product space has these subfolders, and may have others: `Ideation`, `Specification`, `Planning`, `Build`, `Distribution`, `Feedback`, `Retirement` and `Marketing`.
- `Build` is the default name for the folder containing the product's code. `Code` is an allowed alternative.
- `Retirement` is the last lifecycle stage, when the software is retired.
- `Marketing` is a sibling subspace, not a lifecycle stage.

## File and folder names

The names of files and folders follow [FileAs](https://projectcosmos.dev/standards/fileas/).
