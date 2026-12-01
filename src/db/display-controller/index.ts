import type { ComponentMeta, GroupMeta } from '../../model/index.ts'

export const groupMeta: GroupMeta = {
  id: 'display-controller',
  name: 'Display Controller',
  description: 'Display driver and controller ICs for LCD/OLED panels.',
}

export const components: ComponentMeta[] = [
  {
    id: 'ssd1306',
    group: groupMeta.id,
    series: 'SSD1306',
    title: 'SSD1306 128x64 OLED Driver',
    description:
      'Single-chip CMOS OLED/PLED driver with controller for 128x64 dot matrix panels, supports I2C/SPI.',
    category: 'OLED Display Controller',
    variables: [
      { name: 'Resolution', value: '128x64' },
      { name: 'Interface', value: 'I2C / SPI / 8080 / 6800' },
      { name: 'Operating Voltage', value: '1.65V - 3.3V' },
      { name: 'Package', value: 'COG/COF' },
    ],
  },
  {
    id: 'ili9341',
    group: groupMeta.id,
    series: 'ILI9341',
    title: 'ILI9341 240x320 TFT LCD Controller',
    description:
      'a-Si TFT LCD single chip driver with 262K-color display support for 240RGBx320 dot resolution panels.',
    category: 'TFT LCD Controller',
    variables: [
      { name: 'Resolution', value: '240x320' },
      { name: 'Interface', value: 'SPI / 8080 / RGB' },
      { name: 'Color Depth', value: '262K colors' },
      { name: 'Operating Voltage', value: '2.5V - 3.3V' },
    ],
    chapters: ['overview', 'registers', 'timing'],
  },
]
