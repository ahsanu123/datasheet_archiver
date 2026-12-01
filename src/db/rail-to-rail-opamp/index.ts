import type { ComponentMeta, GroupMeta } from '../../model/index.ts'

export const groupMeta: GroupMeta = {
  id: 'rail-to-rail-opamp',
  name: 'Rail-to-Rail Op-Amp',
  description: 'Rail-to-rail input/output CMOS operational amplifiers for low-power, single-supply designs.',
}

export const components: ComponentMeta[] = [
  {
    id: 'opa2342',
    group: groupMeta.id,
    series: 'OPA2342',
    title: 'OPA2342 Dual Low-Cost, Low-Power, Rail-to-Rail Operational Amplifier',
    description:
      'A dual rail-to-rail CMOS operational amplifier optimized for low-cost, low-power, miniature applications, operating on a single supply as low as 2.5V with an input common-mode range extending 300mV beyond the supplies.',
    category: 'Operational Amplifier',
    variables: [
      { name: 'Supply Voltage', value: '2.7V - 5.5V' },
      { name: 'Quiescent Current', value: '150 µA (typ) per amplifier' },
      { name: 'Gain Bandwidth Product', value: '1 MHz' },
      { name: 'Slew Rate', value: '1 V/µs' },
      { name: 'Input Offset Voltage', value: '±1 mV (typ)' },
      { name: 'Package', value: 'MSOP-8, SO-8' },
    ],
  },
]
