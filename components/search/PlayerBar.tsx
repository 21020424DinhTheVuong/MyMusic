import Slider from '@react-native-community/slider'
import { Audio } from 'expo-av'
import { Sound } from 'expo-av/build/Audio'
import React, { useState } from 'react'
import { Pressable, StyleSheet, Text, View } from 'react-native'
import songFile from '../../assets/sound/1.mp3'
import PlayButtonAnimated from '../animated/PlayButtonAnimated'
import { IconSymbol } from '../ui/IconSymbol'

type StatusBarType = {
  positionMillis: number
  durationMillis?: number
}
type MusicPlayerProps = {
  isPlaying: boolean
  setIsPlaying: (val: boolean) => void
}
export default function MusicPlayer({ isPlaying, setIsPlaying }: MusicPlayerProps) {
  const [sound, setSound] = useState<Sound | null>(null)
  const [status, setStatus] = useState<StatusBarType>({ positionMillis: 0, durationMillis: 1 })

  const formatTime = (millis: number) => {
    const totalSeconds = Math.floor(millis / 1000)
    const mins = Math.floor(totalSeconds / 60)
    const secs = totalSeconds % 60
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`
  }

  const playSound = async () => {
    if (!sound) {
      // Tạo sound mới
      const { sound: newSound } = await Audio.Sound.createAsync(songFile, { shouldPlay: true })
      setSound(newSound)
      setIsPlaying(true)
      newSound.setOnPlaybackStatusUpdate((status) => {
        if (status.isLoaded) setStatus(status)
      })
    } else {
      const status = await sound.getStatusAsync()

      if ('isLoaded' in status && status.isLoaded) {
        if (status.isPlaying) {
          setIsPlaying(false)
          await sound.pauseAsync()
        } else {
          setIsPlaying(true)

          await sound.playAsync()
        }
      }
    }
  }

  const seekTo = async (value: number) => {
    if (sound) {
      await sound.setPositionAsync(value)
    }
  }

  return (
    <View style={styles.container}>
      <View style={styles.progressContainer}>
        <Text style={{ color: 'white' }}>{formatTime(status.positionMillis)}</Text>

        <Slider
          style={{ flex: 1, marginHorizontal: 10 }}
          minimumValue={0}
          maximumValue={status.durationMillis}
          value={status.positionMillis}
          minimumTrackTintColor="white"
          maximumTrackTintColor="#ccc"
          thumbTintColor="white"
          onSlidingComplete={seekTo}
        />

        <Text style={{ color: 'white' }}>{formatTime(status.durationMillis || 1)}</Text>
      </View>

      <View style={styles.actionButtonContainer}>
        <IconSymbol
          name="shuffle-outline"
          color={'white'}
          size={30}
          style={styles.iconActionButton}
        />

        <View style={styles.actionPlayButtonContainer}>
          <IconSymbol name="play-skip-back-sharp" size={30} color={'white'} />
          <View>
            <Pressable
              onPress={playSound}
              android_ripple={{ color: 'rgba(255, 255, 255, 1)', borderless: true }}
            >
              <PlayButtonAnimated trigger={isPlaying}>
                <IconSymbol
                  name={isPlaying ? 'pause-circle-outline' : 'play-circle-outline'}
                  size={70}
                  color={'white'}
                />
              </PlayButtonAnimated>
            </Pressable>
          </View>
          <IconSymbol name="play-skip-forward-sharp" size={30} color={'white'} />
        </View>

        <IconSymbol
          name="repeat-outline"
          color={'white'}
          size={30}
          style={styles.iconActionButton}
        />
      </View>

      <View style={styles.additionalButtonContainer}>
        <IconSymbol name="logo-reddit" color={'white'} size={30} />
        <IconSymbol name="musical-notes-outline" color={'white'} size={30} />

        <View
          style={{
            backgroundColor: '#646262ff',
            paddingVertical: 3,
            paddingHorizontal: 10,
            borderRadius: 20,
          }}
        >
          <Text style={{ color: 'white' }}>128 Kbps</Text>
        </View>

        <IconSymbol name="arrow-down-circle-outline" color={'white'} size={30} />

        <IconSymbol name="musical-note-outline" color={'white'} size={30} />
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    // marginTop: 20,
  },
  actionButtonContainer: {
    display: 'flex',
    flexDirection: 'row',
    columnGap: 20,
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  actionPlayButtonContainer: {
    display: 'flex',
    flexDirection: 'row',
    columnGap: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconActionButton: {},
  iconPlay: {
    borderWidth: 2,
    borderColor: 'white',
    borderRadius: 100,
  },
  additionalButtonContainer: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 20,
  },
})
