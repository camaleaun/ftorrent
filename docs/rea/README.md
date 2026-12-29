# Screen analysis (REA)

One file per screen, each with: measured size (px at 100% scale), controls, texts (en and pt-BR), states, flow, and a drawing (`.svg`).

Measurement methods:

- Window templates: exact positions and sizes in dialog units, converted to px at 100% scale. Preferred when available.
- Screen captures of a Windows 7 desktop: the scale is calibrated with standard Windows 7 metrics (default push button about 85×24 px, taskbar 40 px), so values are accurate to about ±5 px. These came out about 18% larger than the templates; the cause is still open (see [installer.md](installer.md)).

Status: in progress.

| Screen | File | State |
|---|---|---|
| Installer | [installer.md](installer.md) | layout measured; texts, order and drawings missing |
| Main window | | not started |

## Size requirement

fTorrent must be as light as the reference 2.2.1 client. Working target: the file a person downloads and runs is at most **399,736 bytes**, the size of the reference file as distributed. That file is packed; it is 913,272 bytes unpacked. Staying under the target without packing is recommended, not required.
