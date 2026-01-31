import { config } from '@tamagui/config/v3'
import { createTamagui } from 'tamagui'

const tamaguiConfig = createTamagui({
  ...config,
  themes: {
    light: {
      background: '#ffffff',
      backgroundHover: '#f5f5f5',
      backgroundPress: '#ebebeb',
      borderColor: '#e5e5e5',
      color: '#000000',
      gray2: '#fafafa',
      gray3: '#f5f5f5',
      gray8: '#8b8b8b',
      gray10: '#6b6b6b',
      gray11: '#5a5a5a',
      blue3: '#e0f2fe',
      blue9: '#0284c7',
      blue10: '#0369a1',
      blue11: '#075985',
      red3: '#fee2e2',
      red9: '#dc2626',
      orange3: '#fed7aa',
      orange5: '#fdba74',
      orange7: '#f97316',
      orange9: '#ea580c',
      green9: '#16a34a',
    },
    dark: {
      background: '#1a1a1a',
      backgroundHover: '#2a2a2a',
      backgroundPress: '#3a3a3a',
      borderColor: '#333333',
      color: '#ffffff',
      gray2: '#1f1f1f',
      gray3: '#2a2a2a',
      gray8: '#8b8b8b',
      gray10: '#a3a3a3',
      gray11: '#c4c4c4',
      blue3: '#1e3a5f',
      blue9: '#0284c7',
      blue10: '#0369a1',
      blue11: '#38bdf8',
      red3: '#4c1d1d',
      red9: '#dc2626',
      orange3: '#4a2c1d',
      orange5: '#ea580c',
      orange7: '#f97316',
      orange9: '#fb923c',
      green9: '#16a34a',
    },
  },
})

export type Conf = typeof tamaguiConfig

declare module 'tamagui' {
  interface TamaguiCustomConfig extends Conf {}
}

export default tamaguiConfig
