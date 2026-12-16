import type { ComponentMeta, GroupMeta } from '../../model/index.ts'

export const groupMeta: GroupMeta = {
  id: 'avr-mcu',
  name: 'AVR Microcontroller',
  description: 'AVR 8-bit RISC microcontroller ICs.',
}

export const components: ComponentMeta[] = [
  {
    id: 'attiny25-45-85',
    group: groupMeta.id,
    series: 'ATtiny25 / ATtiny45 / ATtiny85',
    title: 'Atmel ATtiny25 / ATtiny45 / ATtiny85 8-Bit AVR Microcontrollers',
    description:
      'A family of low-power 8-bit AVR microcontrollers with 2/4/8 KB of in-system programmable Flash, six programmable I/O lines, a four-channel 10-bit ADC, two 8-bit timers, PWM, and a Universal Serial Interface.',
    category: '8-Bit AVR Microcontroller',
    variables: [
      { name: 'Flash Memory', value: '2 KB / 4 KB / 8 KB' },
      { name: 'SRAM', value: '128 B / 256 B / 512 B' },
      { name: 'EEPROM', value: '128 B / 256 B / 512 B' },
      { name: 'Operating Voltage', value: '2.7V - 5.5V (standard) / 1.8V - 5.5V (V variants)' },
      { name: 'Max Clock Frequency', value: '20 MHz (standard) / 10 MHz (V variants)' },
      { name: 'I/O Pins', value: '6' },
      { name: 'ADC', value: '10-bit, 4 single-ended channels' },
      { name: 'Package', value: 'PDIP-8 / SOIC-8 / QFN-20 / TSSOP-8 (ATtiny45/V only)' },
    ],
  },
]
