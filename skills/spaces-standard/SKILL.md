---
name: spaces-standard
description: Reads, creates and updates spaces by the Spaces community standard, where a folder says what it is in a small _SPACE.md file and why it exists in TELOS.md or PURPOSE.md. Use this skill when a folder contains _SPACE.md, TELOS.md or PURPOSE.md, when the user wants to set up, describe, classify, pause or retire a folder for a product, website or organisation, or asks what a project folder is for or whether it is still in use, even if they don't say "space". Not for spaces and tabs in text, or for workspaces inside an editor.
license: CC-BY-4.0
metadata:
  standard: Spaces
  standard-version: "0.1, draft"
  standard-url: https://projectcosmos.dev/standards/spaces/Spaces.spec.md
---

# Spaces: folders that say what they are

This skill applies Spaces 0.1, a draft community standard, from https://projectcosmos.dev/standards/spaces/Spaces.spec.md. Read that page before you set up several spaces, or when a case isn't covered here. If it differs from this skill, follow the page and tell the user that the skill is out of date.

A space is a collection of information with a declared purpose, typically a folder. Two files at its top level describe it:

| File | What it holds | Needed |
| --- | --- | --- |
| `_SPACE.md` | What the space is, in YAML front matter | Optional |
| `TELOS.md` or `PURPOSE.md` | Why it was created and what it is meant to achieve, in a short statement | Recommended |

## Read a space

1. Look for `_SPACE.md` at the top level of the folder. When you start inside a subfolder, look in the folders above it too, because a space can hold other spaces.
2. Read its front matter:

   | Field | Values |
   | --- | --- |
   | `type` | Such as `product`, `prototype` (only for a prototype of a product), `entity` (an organisation or other entity) or `website`. Other types are allowed |
   | `status` | Optional: `active`, `dormant` or `retired` |
   | `stage` | Optional, for products: `Ideation`, `Specification`, `Planning`, `Build`, `Distribution`, `Feedback` or `Retirement` |

3. Read `TELOS.md` or `PURPOSE.md` before you change what is in the space, so that your work fits its purpose.

A folder without `_SPACE.md` can still be a space. There is only less information, so don't report it as an error. A type you don't know isn't an error either.

What the statuses mean:

- **`active`:** being worked on now.
- **`dormant`:** not being worked on, but kept to review, to take ideas from or to revive.
- **`retired`:** no longer in use.

`status` and `stage` are separate. A product can be `dormant` while its stage is `Build`.

## Create a space

1. Ask the user for anything you can't tell from the folder: its type and its purpose. Don't make up a purpose.
2. Write `_SPACE.md` with the front matter at the very beginning. `type` comes first, then `status`, then the fields for that type, such as an entity's domains. Leave out optional fields that the user hasn't given.

   ```yaml
   ---
   type: product
   status: active
   stage: Build
   ---
   ```

3. Write the purpose file, as a short statement in the user's own terms. Name it `TELOS.md` or `PURPOSE.md`. The two mean the same thing, so a space has only one: if either exists, use that one. If the project's other spaces use one of the names, use the same name.
4. Lay out the folders. The standard gives a layout only for software products:

   - **Lifecycle stages:** `Ideation/`, `Specification/`, `Planning/`, `Build/`, `Distribution/`, `Feedback/` and `Retirement/`.
   - **Beside the stages:** `Marketing/`, which is a space of its own inside the product and not a stage.
   - **Code:** goes in `Build/`. `Code/` is allowed in its place, so keep whichever is there.
   - **Other folders:** allowed.

   For every other type, the layout isn't published yet. Keep the folders that are there, ask the user what they want, and don't present a layout as part of the standard.

In a folder that already has files, don't move any of them into a layout without the user's yes. Moving code can break builds and links.

## Update a space

- **Change only the field you mean to change.** Keep the other fields, the ones you don't recognise and any text below the front matter.
- **Changing `status` never moves, renames or deletes anything.** A dormant or retired space stays where it is.
- **Retiring a product:** `status: retired` says that the space is no longer in use, and `stage: Retirement` says that the product is in its last lifecycle stage. Ask which one the user means, or whether they mean both.

## Check a space

Report what differs, and fix only what the user asked you to fix:

- `_SPACE.md` is at the top level, its name is exact, and its front matter starts on the first line and is valid YAML.
- `type` is there and comes first. `status` and `stage` use the values above, with the same capitals.
- `stage` is a field for products, so ask about it when an entity or a website has one.
- There is one purpose file, not two. Having none is allowed, but one is recommended.

The names of other files and folders follow FileAs: https://projectcosmos.dev/standards/fileas/. If the `fileas-standard` skill is installed, use it for them.

---

© 2026 [Kaleido Labs](https://projectcosmos.dev/kaleido-labs/). Licensed under CC BY 4.0: https://creativecommons.org/licenses/by/4.0/. When you share this skill or include it in a product, credit "Spaces skill by Project Cosmos, https://projectcosmos.dev/".
