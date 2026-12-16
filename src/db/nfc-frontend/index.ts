import type { ComponentMeta, GroupMeta } from '../../model/index.ts'

export const groupMeta: GroupMeta = {
  id: 'nfc-frontend',
  name: 'NFC Frontend',
  description: 'Multi-protocol NFC frontend ICs for contactless communication.',
}

export const components: ComponentMeta[] = [
  {
    id: 'AN12650',
    group: groupMeta.id,
    series: 'PN5180',
    title: 'AN12650 Using the PN5180 without Library',
    description:
      'An application note describing how to communicate with the PN5180 directly over SPI without a library, covering host interface commands, register access, RF configuration, and NFC data exchange.',
    category: 'Application Note',
    variables: [
      { name: 'Related Device', value: 'PN5180' },
      { name: 'Interface', value: 'SPI' },
      { name: 'Revision', value: '1.0' },
      { name: 'Release Date', value: '2020-01-07' },
    ],
  },
  {
    id: 'pn5180',
    group: groupMeta.id,
    series: 'PN5180',
    title: 'PN5180 High-Performance Multi-Protocol NFC Frontend',
    description:
      'A 13.56 MHz NFC frontend with an SPI host interface, supporting reader/writer, peer-to-peer, and card emulation modes, with dynamic power control, adaptive waveform and receiver control, and low-power card detection.',
    category: 'NFC Frontend',
    variables: [
      { name: 'Operating Frequency', value: '13.56 MHz' },
      { name: 'Supply Voltage (VBAT)', value: '2.7V - 5.5V' },
      { name: 'Interface', value: 'SPI (up to 7 Mbps)' },
      { name: 'Transmitter Current', value: '250 mA (max)' },
      { name: 'Package', value: 'HVQFN-40 / TFBGA-64' },
    ],
  },
]
