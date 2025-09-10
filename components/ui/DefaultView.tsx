import { ReactNode } from 'react'
import { StyleProp, ViewStyle } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

type DefaultViewProps = {
  children: ReactNode
  style?: StyleProp<ViewStyle>
}

export function DefaultView({ children, style }: DefaultViewProps) {
  return (
    <SafeAreaView style={[{ flex: 1, backgroundColor: '#fff', paddingHorizontal: 16 }, style]}>
      {children}
    </SafeAreaView>
  )
}
