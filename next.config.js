/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: [
    'tamagui',
    '@tamagui/core',
    '@tamagui/lucide-icons',
    '@tamagui/config',
    '@tamagui/animations-react-native'
  ],
  modularizeImports: {
    '@tamagui/lucide-icons': {
      transform: '@tamagui/lucide-icons/dist/esm/icons/{{kebabCase member}}',
      skipDefaultConversion: true,
    },
  },
}

module.exports = nextConfig
