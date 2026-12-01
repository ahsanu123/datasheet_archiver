import type { ComponentMeta, GroupMeta } from '../../model/index.ts'

export const groupMeta: GroupMeta = {
  id: 'avr-mcu',
  name: 'AVR MCU',
  description: '8-bit AVR microcontrollers.',
}

export const components: ComponentMeta[] = [
  {
    id: 'atmega328p',
    group: groupMeta.id,
    series: 'ATmega328P',
    title: 'ATmega328P 8-bit AVR Microcontroller',
    description:
      'Low-power 8-bit AVR microcontroller with 32KB ISP flash, used in many Arduino boards.',
    category: '8-bit Microcontroller',
    variables: [
      { name: 'Flash', value: '32KB' },
      { name: 'SRAM', value: '2KB' },
      { name: 'EEPROM', value: '1KB' },
      { name: 'Max Clock', value: '20MHz' },
      { name: 'Operating Voltage', value: '1.8V - 5.5V' },
      { name: 'Package', value: 'TQFP-32 / DIP-28' },
    ],
    chapters: ['overview', 'electrical-characteristics', 'peripherals', 'instruction-set'],
  },
  {
    id: 'attiny85',
    group: groupMeta.id,
    series: 'ATtiny85',
    title: 'ATtiny85 8-bit AVR Microcontroller',
    description:
      'Compact 8-pin 8-bit AVR microcontroller with 8KB flash, suited for small embedded designs.',
    category: '8-bit Microcontroller',
    variables: [
      { name: 'Flash', value: '8KB' },
      { name: 'SRAM', value: '512B' },
      { name: 'EEPROM', value: '512B' },
      { name: 'Max Clock', value: '20MHz' },
      { name: 'Operating Voltage', value: '2.7V - 5.5V' },
      { name: 'Package', value: 'SOIC-8 / DIP-8' },
    ],
  },
]
