import React, { useEffect, useRef } from 'react'
import { Animated, StyleSheet, View } from 'react-native'

type PlayButtonRippleProps = {
  children: React.ReactNode
  trigger: any // mỗi lần giá trị này đổi thì animate
  rippleColor?: string
}

export default function PlayButtonRipple({
  children,
  trigger,
  rippleColor = 'rgba(240, 233, 233, 1)',
}: PlayButtonRippleProps) {
  const rippleScale = useRef(new Animated.Value(0)).current
  const rippleOpacity = useRef(new Animated.Value(0)).current

  useEffect(() => {
    rippleScale.setValue(0)
    rippleOpacity.setValue(0.6)

    Animated.parallel([
      Animated.timing(rippleScale, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }),
      Animated.timing(rippleOpacity, {
        toValue: 0,
        duration: 400,
        useNativeDriver: true,
      }),
    ]).start()
  }, [trigger])

  return (
    <View style={styles.container}>
      {/* Ripple effect */}
      <Animated.View
        pointerEvents="none"
        style={[
          styles.ripple,
          {
            backgroundColor: rippleColor,
            opacity: rippleOpacity,
            transform: [{ scale: rippleScale }],
          },
        ]}
      />

      {/* Content (icon/play button) */}
      <View style={{ zIndex: 1 }}>{children}</View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  ripple: {
    position: 'absolute',
    width: 120, // chỉnh cho rộng hơn icon
    height: 120,
    borderRadius: 60,
  },
})
