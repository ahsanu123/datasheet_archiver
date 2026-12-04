import type { ComponentMeta, GroupMeta } from '../../model/index.ts'

export const groupMeta: GroupMeta = {
  id: 'io-expander',
  name: 'I/O Expander',
  description: 'Serial-interface digital I/O expander ICs.',
}

export const components: ComponentMeta[] = [
  {
    id: 'mcp23017',
    group: groupMeta.id,
    series: 'MCP23017',
    title: 'MCP23017 16-Bit I/O Expander with Serial Interface',
    description:
      'A 16-bit remote bidirectional I/O expander with a high-speed I2C interface (up to 1.7 MHz), configurable interrupt-on-change outputs, and polarity inversion, addressable up to eight devices per bus.',
    category: 'I/O Expander',
    variables: [
      { name: 'I/O Pins', value: '16-bit' },
      { name: 'Interface', value: 'I2C (100 kHz / 400 kHz / 1.7 MHz)' },
      { name: 'Operating Voltage', value: '1.8V - 5.5V' },
      { name: 'Standby Current', value: '1 µA (max)' },
      { name: 'Package', value: 'QFN-28 / SOIC-28 / SPDIP-28 / SSOP-28' },
    ],
  },
]
