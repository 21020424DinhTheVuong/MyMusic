import ActionButton from '@/components/ActionButton'
import MaybeYouLike from '@/components/MaybeYouLike'
import SearchBar from '@/components/SearchBar'
import SlidingAnimated from '@/components/SlidingAnimated'
import DefaultView from '@/components/ui/DefaultView'
import { IconSymbol } from '@/components/ui/IconSymbol'
import { Colors } from '@/constants/Colors'
import {
  Keyboard,
  KeyboardAvoidingView,
  StyleSheet,
  Text,
  TouchableWithoutFeedback,
  View,
} from 'react-native'

export default function HomeScreen() {
  return (
    <DefaultView>
      <KeyboardAvoidingView style={{ flex: 1 }}>
        <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
          <View style={{ flex: 1 }}>
            <View style={styles.headerContainer}>
              <IconSymbol name="list" color={Colors.light.icon} size={26} />
              <IconSymbol name="notifications" color={Colors.light.icon} size={26} />
            </View>

            <View style={styles.headerTitleContainer}>
              <Text style={{ color: 'white', fontSize: 20 }}>Hi there,</Text>
              <Text style={{ color: 'white', fontSize: 25 }}>Beat that touch your heart</Text>
            </View>

            <SearchBar mode="push" />
            <SlidingAnimated />

            <ActionButton />

            <MaybeYouLike />
          </View>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </DefaultView>
  )
}

const styles = StyleSheet.create({
  headerContainer: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderRadius: 8,
  },
  headerTitleContainer: {
    rowGap: 5,
    marginBottom: 20,
  },
})
