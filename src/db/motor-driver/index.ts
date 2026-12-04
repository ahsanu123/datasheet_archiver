import type { ComponentMeta, GroupMeta } from '../../model/index.ts'

export const groupMeta: GroupMeta = {
  id: 'motor-driver',
  name: 'Motor Driver',
  description: 'Stepper and brushed DC motor driver ICs.',
}

export const components: ComponentMeta[] = [
  {
    id: 'drv8825',
    group: groupMeta.id,
    series: 'DRV8825',
    title: 'DRV8825 Stepper Motor Controller IC',
    description:
      'A PWM microstepping stepper motor driver with a built-in indexer (up to 1/32 microstepping), simple STEP/DIR interface, and integrated overcurrent, thermal shutdown, and undervoltage protection.',
    category: 'Stepper Motor Driver',
    variables: [
      { name: 'Operating Supply Voltage', value: '8.2V - 45V' },
      { name: 'Max Drive Current', value: '2.5A @ 24V, 25°C' },
      { name: 'Microstepping', value: 'Up to 1/32 step' },
      { name: 'Package', value: 'HTSSOP-28 (PowerPAD)' },
    ],
  },
  {
    id: 'drv8871',
    group: groupMeta.id,
    series: 'DRV8871',
    title: 'DRV8871 3.6-A Brushed DC Motor Driver With Internal Current Sense',
    description:
      'An H-bridge brushed DC motor driver with PWM control, current regulation without a sense resistor, and integrated overcurrent, thermal shutdown, and undervoltage protection with automatic fault recovery.',
    category: 'Brushed DC Motor Driver',
    variables: [
      { name: 'Operating Voltage', value: '6.5V - 45V' },
      { name: 'Peak Current Drive', value: '3.6A' },
      { name: 'RDS(on) (HS + LS)', value: '565 mΩ (typ)' },
      { name: 'Package', value: '8-Pin HSOP (PowerPAD)' },
    ],
  },
]
