import type { ComponentMeta, GroupMeta } from '../../model/index.ts'

export const groupMeta: GroupMeta = {
  id: 'risc-mcu',
  name: 'RISC-V MCU',
  description: 'RISC-V based microcontrollers.',
}

export const components: ComponentMeta[] = [
  {
    id: 'ch32v003',
    group: groupMeta.id,
    series: 'CH32V003',
    title: 'CH32V003 RISC-V General Purpose MCU',
    description:
      'Low-cost 32-bit RISC-V microcontroller based on the QingKe RV32EC core, aimed at general purpose control applications.',
    category: '32-bit Microcontroller',
    variables: [
      { name: 'Core', value: 'QingKe RV32EC' },
      { name: 'Flash', value: '16KB' },
      { name: 'SRAM', value: '2KB' },
      { name: 'Max Clock', value: '48MHz' },
      { name: 'Operating Voltage', value: '2.0V - 5.5V' },
      { name: 'Package', value: 'TSSOP-20' },
    ],
    chapters: ['overview', 'memory-map', 'peripherals'],
  },
  {
    id: 'gd32vf103',
    group: groupMeta.id,
    series: 'GD32VF103',
    title: 'GD32VF103 RISC-V Mainstream MCU',
    description:
      'Mainstream 32-bit RISC-V microcontroller built around the Bumblebee core, pin-to-pin compatible with STM32F103.',
    category: '32-bit Microcontroller',
    variables: [
      { name: 'Core', value: 'RISC-V Bumblebee' },
      { name: 'Flash', value: '128KB' },
      { name: 'SRAM', value: '32KB' },
      { name: 'Max Clock', value: '108MHz' },
      { name: 'Operating Voltage', value: '2.6V - 3.6V' },
      { name: 'Package', value: 'LQFP-64' },
    ],
  },
]
