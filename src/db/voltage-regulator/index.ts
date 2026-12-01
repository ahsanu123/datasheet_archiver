import type { ComponentMeta, GroupMeta } from '../../model/index.ts'

export const groupMeta: GroupMeta = {
  id: 'voltage-regulator',
  name: 'Voltage Regulator',
  description: 'Linear and switching voltage regulator ICs.',
}

export const components: ComponentMeta[] = [
  {
    id: 'lm317',
    group: groupMeta.id,
    series: 'LM317',
    title: 'LM317 Adjustable Voltage Regulator',
    description:
      'A three-terminal adjustable linear voltage regulator capable of supplying 1.5A over a 1.25V to 37V output range.',
    category: 'Linear Voltage Regulator',
    variables: [
      { name: 'Output Voltage', value: '1.25V - 37V' },
      { name: 'Output Current', value: '1.5A' },
      { name: 'Package', value: 'TO-220' },
      { name: 'Dropout Voltage', value: '1.5V' },
    ],
  },
  {
    id: 'lm7805',
    group: groupMeta.id,
    series: 'LM7805',
    title: 'LM7805 5V Fixed Voltage Regulator',
    description:
      'A fixed 5V, 1A three-terminal positive voltage regulator with internal thermal overload and short-circuit protection.',
    category: 'Linear Voltage Regulator',
    variables: [
      { name: 'Output Voltage', value: '5V' },
      { name: 'Output Current', value: '1A' },
      { name: 'Package', value: 'TO-220' },
      { name: 'Dropout Voltage', value: '2V' },
    ],
  },
  {
    id: 'NCP133-D',
    group: groupMeta.id,
    series: 'NCP133',
    title: 'NCP133 500 mA Very Low Dropout Bias Rail CMOS Voltage Regulator',
    description:
      'A 500 mA VLDO CMOS regulator with a separate bias supply (VBIAS), NMOS pass transistor, ±1.5% accuracy over temperature and ultra-low 140mV typical dropout, in a space-constrained XDFN6 package.',
    category: 'Low Dropout (LDO) Voltage Regulator',
    variables: [
      { name: 'Output Voltage', value: '0.8V - 2.1V (Fixed) / 0.8V - 3.6V (Adjustable)' },
      { name: 'Output Current', value: '500 mA' },
      { name: 'Input Voltage', value: '0.8V - 5.5V' },
      { name: 'Bias Voltage', value: '2.4V - 5.5V' },
      { name: 'Dropout Voltage', value: '140 mV (typ) @ 500mA' },
      { name: 'Package', value: 'XDFN6 1.2mm x 1.2mm' },
    ],
  },
]
