import { IconSymbol } from '@/components/ui/IconSymbol'
import { Colors } from '@/constants/Colors'
import React from 'react'
import { Image, Pressable, StyleSheet, Text, View } from 'react-native'

function ModalPlay() {
  return (
    <View style={styles.container}>
      <View style={styles.imageContainer}>
        <Image source={require('../../../assets/slide/1.jpg')} style={styles.image} />
      </View>

      <View style={styles.informationSongContainer}>
        <Pressable>
          <IconSymbol name="share-social-outline" color={'white'} size={25} />
        </Pressable>

        <View style={styles.informationSong}>
          <Text style={styles.nameSong}>Phesp mafu</Text>
          <Text style={styles.authorSong}>CUonvaf</Text>
        </View>

        <Pressable>
          <IconSymbol name="heart-outline" color={'white'} size={25} />
        </Pressable>
      </View>
    </View>
  )
}

export default ModalPlay

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.dark.background,
  },
  imageContainer: {
    alignSelf: 'center',
    marginTop: 70,
  },
  image: {
    width: 250,
    height: 250,
    borderRadius: 250,
    borderWidth: 2,
    borderColor: 'white',
  },
  informationSongContainer: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 20,
    marginVertical: 90,
  },
  informationSong: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
  },
  nameSong: {
    color: 'white',
    fontSize: 20,
  },
  authorSong: {
    color: Colors.light.icon,
    fontSize: 16,
  },
})
