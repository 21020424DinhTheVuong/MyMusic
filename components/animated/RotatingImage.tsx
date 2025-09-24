import React, { useEffect, useRef } from 'react'
import { Animated, Easing, ImageSourcePropType, StyleSheet } from 'react-native'

type RotatingImageProps = {
  source: ImageSourcePropType
  size?: number
  isPlaying: boolean
}

export default function RotatingImage({ source, size = 200, isPlaying }: RotatingImageProps) {
  const rotateAnim = useRef(new Animated.Value(0)).current
  const animation = useRef<Animated.CompositeAnimation | null>(null)

  useEffect(() => {
    animation.current = Animated.loop(
      Animated.timing(rotateAnim, {
        toValue: 1,
        duration: 10000,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    )
  }, [rotateAnim])

  useEffect(() => {
    if (isPlaying) {
      animation.current?.start()
    } else {
      animation.current?.stop()
    }
  }, [isPlaying])

  const spin = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  })

  return (
    <Animated.Image
      source={source}
      style={[
        styles.image,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          transform: [{ rotate: spin }],
        },
      ]}
    />
  )
}

const styles = StyleSheet.create({
  image: {
    borderWidth: 3,
    borderColor: 'white',
  },
})
