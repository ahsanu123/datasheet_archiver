# ATmega328P — Instruction Set

> Dummy datasheet content generated for prototyping purposes.

## Instruction Set Summary

The AVR instruction set has 131 instructions, most of which execute in a
single clock cycle.

| Mnemonic | Operands | Description | Clocks |
| --- | --- | --- | --- |
| ADD | Rd, Rr | Add two registers | 1 |
| LDI | Rd, K | Load immediate | 1 |
| RJMP | k | Relative jump | 2 |
| CALL | k | Long call to a subroutine | 4 |
| RET | - | Return from subroutine | 4 |

## Addressing Modes

Supports register direct, register indirect (with pre/post increment), and
direct/indirect data memory addressing.
