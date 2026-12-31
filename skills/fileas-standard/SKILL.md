---
name: fileas-standard
description: Names files and folders by the FileAs community standard, where the name itself says what a file is and who it is for. Use this skill when creating, naming, renaming or organising documents, notes and folders in a project that follows FileAs, when the user asks for clear or consistent file names, or when a name such as "2026-10-24-TeamMeeting.md", "_SPACE.md" or "Getting Started.doc.md" needs explaining, even if they don't say "FileAs". Not for naming variables, functions or source code files.
license: CC-BY-4.0
metadata:
  standard: FileAs
  standard-version: "0.1, draft"
  standard-url: https://projectcosmos.dev/standards/fileas/FileAs.spec.md
---

# FileAs: naming files and folders

This skill applies FileAs 0.1, a draft community standard, from https://projectcosmos.dev/standards/fileas/FileAs.spec.md. Read that page before you name a whole collection, or when a case isn't covered here. If it differs from this skill, follow the page and tell the user that the skill is out of date.

Each rule has a level:

- **Required:** a name must follow it to count as FileAs.
- **Recommended:** follow it unless there is a good reason not to.
- **Optional:** use it only when the user or the project already does.

## Before you name anything

1. Look at the names already in the folder, and match their Optional choices, such as spaces and types.
2. Leave alone every name that a tool needs, such as `CLAUDE.md`, `package.json` or `.gitignore`, even where it differs from FileAs (Required).
3. Leave source code files to the conventions of their language and framework, unless the user says otherwise. FileAs doesn't mention source code, so this is the skill's own rule.

## Name a file

1. **Choose the style by who the file is for (Required).**

   | The file is | Style | Example |
   | --- | --- | --- |
   | Ordinary content | Camel case, starting with a capital | `BookReviews.md` |
   | One of the space's own files, which people edit or should read | Capitals | `TELOS.md` |
   | Something people can skip | Lower case | `changelog.md` |
   | Important metadata about the folder, or its configuration | Leading underscore | `_SPACE.md` |
   | Read only by tools | Leading dot | `.DS_Store` |

2. **Put the parts in this order (Required):** description, types, format. In `2026-10-24-VoiceShortcut.devops.idea.md`, the description is `2026-10-24-VoiceShortcut`, the types are `devops` and `idea`, from specific to general, and the format is `md`.
3. **Write the description:**
   - No dots, because dots only separate the types and the format (Required). Write `ReleaseNotes-2-1.md`, not `ReleaseNotes-2.1.md`.
   - Hyphens separate its components, as in `Recipes-Desserts` (Required).
   - Underscores join words when the name is all capitals or all lower case, as in `STYLE_GUIDE.md` (Required).
   - A date comes first, as year, month and day, as in `2026-10-24-TeamMeeting.md` (Required).
   - Documentation can have spaces, as in `Website Infrastructure.sop.md` (Optional). Other files have no spaces.
4. **Add a type only if the user or the project uses them (Optional).** The registry at https://projectcosmos.dev/registry/ lists types that others share. If the `semantic-types` skill is installed, use it to choose one.
5. **Check the choice (Recommended):**
   - Related files share a description and differ only in their types: `VoiceShortcut.idea.md` and `VoiceShortcut.intent.md`.
   - Files with different purposes don't have names that are easily confused.
   - The name still makes sense if the file moves to another folder, because it keeps its name.

## Name a folder

A folder's name has a description only, with no types and no format.

| The folder is | Style | Example | Level |
| --- | --- | --- | --- |
| Ordinary | Camel case, starting with a capital | `MeetingNotes/` | Required |
| One that people can skip | Lower case | `scripts/` | Required |
| In several components | Hyphens between them | `Recipes-Desserts/` | Required |
| One that people need to notice | Leading underscore | `_TEMPLATES/` | Recommended |
| A top-level space | Spaces are allowed | `Home Renovation/` | Optional |
| The one that differs in a folder of similar files | All capitals. A file can do this too | `REJECTED/` | Optional |

## Files with fixed names

| File | What it is for | Level |
| --- | --- | --- |
| `README.md` | What a folder is for | Recommended |
| `changelog.md` | What changed, and when. Always in lower case | Recommended |
| `DECISIONS.md` | The decisions that are still in force | Optional |

`_SPACE.md`, `TELOS.md` and `PURPOSE.md` belong to the Spaces standard: https://projectcosmos.dev/standards/spaces/.

## Read a name

1. Note a leading underscore or dot, then remove it.
2. Split on dots. The first piece is the description, the last is the format, and any between them are types.
3. Split the description on hyphens, then split each part on underscores. Hyphens separate parents, and underscores separate the words inside each one: `summer_holiday-packing_list` is `summer holiday`, then `packing list`.

A middle piece isn't always a type. `archive.tar.gz`, `types.d.ts` and `Button.spec.js` follow their tools' own naming.

## Settings and passwords

- Put settings in the front matter of a Markdown file, not in JSON, unless a tool needs its own format (Recommended).
- Never write a password in a file. Write where it is kept (Required).

## Rename files that already exist

A rename can break links, imports and scripts, so plan it first:

1. List each old name beside its new one, with the rule behind the change. Leave out names that already follow FileAs.
2. Search for every mention of the old names, and look for two files that would end up with the same name. Treat names that differ only in capitals as the same, because many file systems do.
3. Show the user the list, and wait for their yes.
4. Rename, with `git mv` for files that Git tracks. When only the capitals change, go through a temporary name.
5. Update the mentions, then search again for the old names.

If the user asked only for a check, stop after the list. Say which changes are Required and which are Recommended.

---

© 2026 [Kaleido Labs](https://projectcosmos.dev/kaleido-labs/). Licensed under CC BY 4.0: https://creativecommons.org/licenses/by/4.0/. When you share this skill or include it in a product, credit "FileAs skill by Project Cosmos, https://projectcosmos.dev/".
