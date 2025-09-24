import MarqueeText from '@/components/animated/MarqueeText'
import RotatingImage from '@/components/animated/RotatingImage'
import MusicPlayer from '@/components/search/PlayerBar'
import { IconSymbol } from '@/components/ui/IconSymbol'
import { Colors } from '@/constants/Colors'
import React, { useState } from 'react'
import { Pressable, StyleSheet, View } from 'react-native'

function ModalPlay() {
  const [isPlaying, setIsPlaying] = useState(false)

  return (
    <View style={styles.container}>
      <View style={styles.imageContainer}>
        <RotatingImage
          source={require('../../../assets/slide/1.jpg')}
          size={250}
          isPlaying={isPlaying}
        />
      </View>

      <View style={styles.informationSongContainer}>
        <Pressable>
          <IconSymbol name="share-social-outline" color={'white'} size={25} />
        </Pressable>

        <View style={styles.informationSong}>
          <MarqueeText
            text="Phesp mafu ahlksdl lkasjhdj lasjlkdsoduqwi lkashd"
            style={styles.nameSong}
            width={200}
          />
          <MarqueeText
            text="CUonvaf siêu dài để testddgf ádasdsda"
            style={styles.authorSong}
            width={180}
          />
        </View>

        <Pressable>
          <IconSymbol name="heart-outline" color={'white'} size={25} />
        </Pressable>
      </View>

      <MusicPlayer isPlaying={isPlaying} setIsPlaying={setIsPlaying} />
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
