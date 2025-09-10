// Fallback for using MaterialIcons on Android and web.

import { Ionicons } from '@expo/vector-icons'
import { SymbolWeight } from 'expo-symbols'
import { ComponentProps } from 'react'
import { OpaqueColorValue, type StyleProp, type TextStyle } from 'react-native'

type IoniconName = ComponentProps<typeof Ionicons>['name']

export function IconSymbol({
  name,
  size = 24,
  color,
  style,
}: {
  name: IoniconName
  size?: number
  color: string | OpaqueColorValue
  style?: StyleProp<TextStyle>
  weight?: SymbolWeight
}) {
  return <Ionicons color={color} size={size} name={name} style={style} />
}
