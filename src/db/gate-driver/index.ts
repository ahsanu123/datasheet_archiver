import type { ComponentMeta, GroupMeta } from '../../model/index.ts'

export const groupMeta: GroupMeta = {
  id: 'gate-driver',
  name: 'Gate Driver',
  description: 'Gate driver ICs for MOSFETs, IGBTs, and SiC power devices.',
}

export const components: ComponentMeta[] = [
  {
    id: 'ucc23511',
    group: groupMeta.id,
    series: 'UCC23511',
    title: 'UCC23511 Opto-Compatible Single-Channel Isolated Gate Driver',
    description:
      'An opto-compatible isolated gate driver for IGBTs, MOSFETs, and SiC MOSFETs with 1.5A source and 2A sink peak output current, 5.7kV RMS reinforced isolation, and rail-to-rail output.',
    category: 'Isolated Gate Driver',
    variables: [
      { name: 'Output Supply Voltage', value: '14V - 33V (10V - 33V for UCC23511B)' },
      { name: 'Peak Output Current', value: '1.5A source / 2A sink' },
      { name: 'Isolation Rating', value: '5.7kV RMS' },
      { name: 'Propagation Delay', value: '105ns (max)' },
      { name: 'Package', value: 'Stretched SO-6 (7.5 x 4.68 mm)' },
    ],
  },
]
