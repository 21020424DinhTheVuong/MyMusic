import ModalPlay from '@/app/home/play/modal-play'
import { Colors } from '@/constants/Colors'
import React, { useRef, useState } from 'react'
import { Animated, Image, Pressable, StyleSheet, Text, View } from 'react-native'
import { IconSymbol } from '../ui/IconSymbol'
import PlaySong from './PlaySong'

function Songs() {
  const [like, setLike] = useState<boolean>(false)
  const scaleAnim = useRef(new Animated.Value(1)).current
  const [isModalVisible, setModalVisible] = useState(false)

  const handlePress = () => {
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.7,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1.2,
        duration: 150,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start()

    setLike(!like)
  }
  return (
    <View style={styles.container}>
      <Pressable onPress={() => setModalVisible(true)}>
        <View style={styles.songContainer}>
          <Image source={require('../../assets/slide/1.jpg')} style={styles.image} />
          <View style={styles.informationContainer}>
            <Text style={styles.nameSong} numberOfLines={1} ellipsizeMode="tail">
              Phép màu Phép mà Phép mà mà Phép màmà Phép mà
            </Text>
            <Text style={styles.authorSong} numberOfLines={1} ellipsizeMode="tail">
              VươngVương Vương VươngVương VươngVương Vương
            </Text>
          </View>
          <View style={styles.actionButton}>
            <Pressable onPress={handlePress}>
              <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
                <IconSymbol name="heart" color={like ? 'pink' : 'white'} size={18} />
              </Animated.View>
            </Pressable>
            <Pressable>
              <IconSymbol name="ellipsis-vertical" color={'white'} size={18} />
            </Pressable>
          </View>
        </View>
      </Pressable>

      <PlaySong visible={isModalVisible} onClose={() => setModalVisible(false)}>
        <ModalPlay />
      </PlaySong>
    </View>
  )
}

export default Songs
const styles = StyleSheet.create({
  container: {
    height: 100,
    marginTop: 20,
    marginHorizontal: 10,
  },
  songContainer: {
    display: 'flex',
    flexDirection: 'row',
    columnGap: 15,
    alignItems: 'center',
  },
  informationContainer: {
    maxWidth: '65%',
  },
  image: {
    height: 60,
    width: 60,
    borderRadius: 10,
  },
  nameSong: {
    color: 'white',
    fontSize: 18,
  },
  authorSong: {
    color: Colors.light.icon,
  },
  actionButton: {
    display: 'flex',
    flexDirection: 'row',
    columnGap: 10,
  },
})
