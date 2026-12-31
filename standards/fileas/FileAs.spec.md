# FileAs

> Version 0.1, draft. A community standard from Project Cosmos, projectcosmos.dev.
>
> © 2026 [Kaleido Labs](https://projectcosmos.dev/kaleido-labs/). Licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Credit: FileAs by Project Cosmos, https://projectcosmos.dev/standards/fileas/.

## Purpose

FileAs is a set of conventions for naming files and folders. Many of them put metadata in the name itself, so that people, applications and agents can tell what a file or folder is before opening it.

FileAs covers names. MarkAs covers the syntax inside a Markdown file. The [Spaces standard](https://projectcosmos.dev/standards/spaces/) covers how a space is laid out.

## Levels

Using FileAs is voluntary. For anyone who uses it, each convention has one of three levels.

| Level | Meaning |
| --- | --- |
| Required | A name must follow it to count as FileAs. |
| Recommended | Follow it unless there is a good reason not to. |
| Optional | Allowed, but nobody has to use it. |

**For developers:** the levels have the meanings of REQUIRED, RECOMMENDED and OPTIONAL in [RFC 2119](https://www.rfc-editor.org/rfc/rfc2119.html).

## Who a file is for

The style of a name shows who the file is for.

| Style | Meaning | Example | Level |
| --- | --- | --- | --- |
| Capitals | One of a space's own files, which people edit or should read. | `TELOS.md` | Required |
| Lower case | A file that people can skip. | `changelog.md` | Required |
| Camel case, starting with a capital | Ordinary content. | `BookReviews.md` | Required |
| Leading underscore | Important metadata about the folder, or its configuration. | `_SPACE.md` | Required |
| Leading dot | A file that only tools read. | `.DS_Store` | Required |

The underscore sorts the file to the top of a file listing, so that it is more visible. This matters because the file is important for people to discover. Some listings, such as Git's, sort names that start with a capital above the underscore.

## How a name reads

A name has three kinds of parts, from left to right. This order is Required.

| Part | What it says | In `2026-10-24-VoiceShortcut.devops.idea.md` |
| --- | --- | --- |
| Description | What is in the file. | `2026-10-24-VoiceShortcut` |
| Types | What kind of information it is, from specific to general. | `.devops`, then `.idea` |
| Format | The basic file format. | `.md` |

The description has no dots, because dots only separate the types and the format.

### Types

Types are opt-in, so using one is Optional. Anyone can define a type. Project Cosmos keeps a [registry of types and their extensions](https://projectcosmos.dev/registry/), so that others can adopt them.

### Inside the description

- **Hyphens (Required):** structure the description by separating its components, as in the key `bookTask-001`.
- **Underscores (Required):** join words in place of spaces, when a name is all capitals or all lower case, such as `STYLE_GUIDE.md`.
- **Dates (Required):** when a name has a date, the date comes first, as year, month and day, such as `2026-10-24-TeamMeeting.md`. Files then sort by date.
- **Spaces (Optional):** documentation can have spaces in its description, such as `Website Infrastructure.sop.md`, because it is written for people to read. Other files have no spaces.

A description can have both hyphens and underscores.

**In plain words:** hyphens split a name into parts, and underscores join the words inside each part. It works like a postal address, where commas separate the street from the city, and spaces separate the words in each.

**For developers:** hyphens have lower precedence than underscores. Split the description on hyphens first, then split each part on underscores. In a tree, the parts between hyphens are parent nodes, and the words between underscores are their children.

```text
summer_holiday-packing_list
├── summer_holiday
│   ├── summer
│   └── holiday
└── packing_list
    ├── packing
    └── list
```

### Reading a name in code

1. Remove a leading underscore or dot, and note which it was.
2. Split on dots. The first piece is the description, the last is the format, and any pieces between them are types.
3. Split the description on hyphens.
4. Split each of those parts on underscores.

```text
name        = [ "_" | "." ] description { "." type } [ "." format ]
description = part { "-" part }
part        = word { "_" word }
```

A folder's name has a description only.

## Choosing names

These are Recommended.

- **Related files share a description:** they differ only in their types, such as `VoiceShortcut.idea.md` and `VoiceShortcut.intent.md`.
- **Different purposes get distinct names:** files with different purposes should not have names that are easily confused.
- **Names are stable:** a file keeps its name when it moves to another folder.

## Folders

| Convention | Example | Level |
| --- | --- | --- |
| An ordinary folder is in camel case, starting with a capital. | `MeetingNotes/` | Required |
| A folder that people can skip is in lower case. | `scripts/` | Required |
| Hyphens structure a folder's name. | `Recipes-Desserts/` | Required |
| A folder that people need to notice starts with an underscore. | `_TEMPLATES/` | Recommended |
| A top-level space can have spaces in its name. | `Home Renovation/` | Optional |
| In a folder of similar files, the one file or folder that is different can be in all capitals, so that it stands out. | `REJECTED/` | Optional |

## Files with fixed names

| File | What it is for | Level |
| --- | --- | --- |
| `README.md` | What a folder is for. | Recommended |
| `changelog.md` | What changed, and when. Always in lower case. | Recommended |
| `DECISIONS.md` | The decisions that are still in force. | Optional |

**Names that other tools need (Required):** these stay as the tool expects them, such as `CLAUDE.md` or `package.json`, even where they differ from FileAs.

The files that belong to a space, such as `_SPACE.md` and `TELOS.md`, are in the [Spaces standard](https://projectcosmos.dev/standards/spaces/).

## Settings and passwords

- **Settings (Recommended):** go in the front matter of a Markdown file, not in JSON, unless a tool needs its own format.
- **Passwords (Required):** a file says where a password is kept, and never holds it.
