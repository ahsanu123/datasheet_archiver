import type { ComponentMeta, GroupMeta } from '../../model/index.ts'

export const groupMeta: GroupMeta = {
  id: 'voltage-regulator',
  name: 'Voltage Regulator',
  description: 'Linear and switching voltage regulator ICs.',
}

export const components: ComponentMeta[] = [
  {
    id: 'mic5219',
    group: groupMeta.id,
    series: 'MIC5219',
    title: 'MIC5219 500 mA Peak Output LDO Regulator',
    description:
      'An efficient linear voltage regulator with high peak output current capability (500 mA peak), very low dropout voltage, and better than 1% output voltage accuracy.',
    category: 'Low Dropout (LDO) Voltage Regulator',
    variables: [
      { name: 'Output Current', value: '500 mA (peak)' },
      { name: 'Dropout Voltage', value: '500 mV (max) @ full load' },
      { name: 'Output Accuracy', value: '±1%' },
      { name: 'Package', value: 'SOT23-5 / VDFN / Thin DFN / MSOP-8' },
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
  {
    id: 'xl4015',
    group: groupMeta.id,
    series: 'XL4015',
    title: 'XL4015 5A 180KHz 36V Buck DC to DC Converter',
    description:
      'A 180 KHz fixed-frequency PWM buck (step-down) DC/DC converter capable of driving a 5A load with high efficiency (up to 96%), low ripple, and excellent line and load regulation.',
    category: 'Switching Voltage Regulator',
    variables: [
      { name: 'Input Voltage', value: '8V - 36V' },
      { name: 'Output Voltage', value: '1.25V - 32V (Adjustable)' },
      { name: 'Output Current', value: '5A' },
      { name: 'Switching Frequency', value: '180 KHz (fixed)' },
      { name: 'Dropout Voltage', value: '0.3V (min)' },
      { name: 'Package', value: 'TO263-5L' },
    ],
  },
]
