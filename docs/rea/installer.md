# Installer: measured layout

Measurements only. Sizes come from the window templates of a 2.2.1 generation installer, read without running it. The purpose of each page is inferred from its layout and still has to be confirmed on screen.

## Units

Templates use dialog units (DLU) with an 8 pt system dialog font. Pixels below are for 100% scale, assuming the usual 6×13 base: `px = DLU × 1.5` horizontally and `DLU × 1.625` vertically, rounded. Sizes are the client area, without the title bar and borders.

## Language window

Client area: 231×77 DLU, about 347×125 px.

| Control | Position (DLU) | Size (DLU) | Size (px) |
|---|---|---|---|
| Label | 6, 8 | 222×8 | 333×13 |
| Language list (drop-down) | 5, 20 | 141 wide | 212 wide |
| Status text | 2, 35 | 226×8 | 339×13 |
| Progress bar | 0, 47 | 228×8 | 342×13 |
| OK (default) | 123, 60 | 50×14 | 75×23 |
| Cancel | 178, 60 | 50×14 | 75×23 |

## Wizard frame

Client area: 332×214 DLU, about 498×348 px. Every page is shown inside the content area.

| Control | Position (DLU) | Size (DLU) | Size (px) |
|---|---|---|---|
| Header band | 0, 0 | 332×36 | 498×59 |
| Title | 7, 6 | 280×10 | 420×16 |
| Subtitle | 10, 17 | 280×16 | 420×26 |
| Icon | 300, 8 | 20×20 | 30×33 |
| Content area | 0, 38 | 332×142 | 498×231 |
| Back | 166, 193 | 50×14 | 75×23 |
| Next (default) | 216, 193 | 50×14 | 75×23 |
| Cancel | 274, 193 | 50×14 | 75×23 |

Back and Next touch each other; Cancel is 8 DLU (12 px) to the right of Next.

## Pages

Positions are relative to the content area.

### Text page (welcome, notice)

| Control | Position (DLU) | Size (DLU) |
|---|---|---|
| Text | 8, 8 | 316×132 |

### Licence

| Control | Position (DLU) | Size (DLU) |
|---|---|---|
| Intro text | 8, 8 | 316×14 |
| Read-only text with vertical scroll | 8, 26 | 316×93 |
| Footer text | 8, 127 | 316×14 |

### Install location

| Control | Position (DLU) | Size (DLU) |
|---|---|---|
| Group | 15, 9 | 299×52 |
| Checkbox, inside the group | 25, 19 | 252×16 |
| Path field, inside the group | 25, 40 | 215×12 |
| Browse button, inside the group | 249, 39 | 55×15 |
| Checkbox 1 | 15, 74 | 176×13 |
| Checkbox 2 | 15, 85 | 176×14 |
| Checkbox 3 | 15, 98 | 176×13 |

### Configuration

| Control | Position (DLU) | Size (DLU) |
|---|---|---|
| Text 1 | 15, 9 | 301×11 |
| Group 1 | 15, 19 | 299×40 |
| Checkbox 1.1 | 21, 30 | 288×13 |
| Checkbox 1.2 | 21, 41 | 289×14 |
| Text 2 | 15, 66 | 301×11 |
| Group 2 | 15, 76 | 299×52 |
| Checkbox 2.1 | 21, 87 | 288×13 |
| Checkbox 2.2 | 21, 98 | 287×14 |
| Checkbox 2.3 | 21, 111 | 289×13 |

Pages with third-party offers are left out on purpose: fTorrent has none.

## Still open

- Page order, texts (en and pt-BR) and states: they are not in the templates, so they need screen captures.
- Scale: the earlier capture-based sizes are about 18% larger than these, for both windows. Either the captures were not at 100% scale or their calibration was off. Check on a real desktop before building.
- Drawings (`.svg`).
