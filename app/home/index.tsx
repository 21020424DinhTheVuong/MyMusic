import { DefaultView } from '@/components/ui/DefaultView'
import { StyleSheet, Text } from 'react-native'

export default function HomeScreen() {
  return (
    <DefaultView>
      <Text>Home</Text>
    </DefaultView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
})
