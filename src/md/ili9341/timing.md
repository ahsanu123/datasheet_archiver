# ILI9341 — Timing

> Dummy datasheet content generated for prototyping purposes.

## SPI Interface Timing

| Symbol | Parameter | Min | Max | Unit |
| --- | --- | --- | --- | --- |
| Tcycle | Serial clock cycle | 100 | - | ns |
| Tsu | SDA setup time | 15 | - | ns |

## Power-On Sequence

Reset should be held low for at least 10ms after VCI becomes stable, then
released and followed by a 120ms delay before sending further commands.
