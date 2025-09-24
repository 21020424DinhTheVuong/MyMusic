// import React, { useEffect, useRef, useState } from 'react'
// import { Animated, Easing, ScrollView, Text, View } from 'react-native'

// type MarqueeTextProps = {
//   text: string
//   style?: any
//   width: number
//   speed?: number // px per second
//   delay?: number
// }

// export default function MarqueeText({
//   text,
//   style,
//   width,
//   speed = 40,
//   delay = 1000,
// }: MarqueeTextProps) {
//   const scrollX = useRef(new Animated.Value(0)).current
//   const scrollRef = useRef<ScrollView>(null)
//   const [textWidth, setTextWidth] = useState(0)

//   useEffect(() => {
//     if (textWidth > width) {
//       const distance = textWidth - width
//       const duration = (distance / speed) * 1000

//       const loopAnim = () => {
//         Animated.sequence([
//           Animated.timing(scrollX, {
//             toValue: distance,
//             duration,
//             easing: Easing.linear,
//             useNativeDriver: false,
//           }),
//           Animated.delay(1500),
//           Animated.timing(scrollX, {
//             toValue: 0,
//             duration: duration / 2, // quay về nhanh hơn
//             easing: Easing.linear,
//             useNativeDriver: false,
//           }),
//           Animated.delay(1500),
//         ]).start(() => loopAnim())
//       }

//       const timer = setTimeout(loopAnim, delay)
//       return () => clearTimeout(timer)
//     }
//   }, [textWidth, width, speed, delay])

//   useEffect(() => {
//     const id = scrollX.addListener(({ value }) => {
//       scrollRef.current?.scrollTo({ x: value, animated: false })
//     })
//     return () => scrollX.removeListener(id)
//   }, [scrollX])

//   return (
//     <View style={{ width, overflow: 'hidden' }}>
//       <Animated.ScrollView
//         ref={scrollRef}
//         horizontal
//         scrollEnabled={false}
//         showsHorizontalScrollIndicator={false}
//       >
//         <Text
//           style={style}
//           numberOfLines={1}
//           onLayout={(e) => setTextWidth(e.nativeEvent.layout.width)}
//         >
//           {text}
//         </Text>
//       </Animated.ScrollView>
//     </View>
//   )
// }

import React, { useEffect, useRef, useState } from 'react'
import { Animated, Easing, ScrollView, Text, View } from 'react-native'

type MarqueeTextProps = {
  text: string
  style?: any
  width: number
  speed?: number // px per second
  delay?: number
}

export default function MarqueeText({
  text,
  style,
  width,
  speed = 40,
  delay = 3000,
}: MarqueeTextProps) {
  const scrollX = useRef(new Animated.Value(0)).current
  const scrollRef = useRef<ScrollView>(null)
  const [textWidth, setTextWidth] = useState(0)

  useEffect(() => {
    if (textWidth > width) {
      const distance = textWidth - width
      const duration = (distance / speed) * 1000

      const loopAnim = () => {
        Animated.sequence([
          Animated.timing(scrollX, {
            toValue: distance,
            duration,
            easing: Easing.linear,
            useNativeDriver: false,
          }),
          Animated.delay(3000),
        ]).start(() => {
          scrollX.setValue(0)
          loopAnim()
        })
      }

      const timer = setTimeout(loopAnim, delay)
      return () => clearTimeout(timer)
    }
  }, [textWidth, width, speed, delay])

  useEffect(() => {
    const id = scrollX.addListener(({ value }) => {
      scrollRef.current?.scrollTo({ x: value, animated: false })
    })
    return () => scrollX.removeListener(id)
  }, [scrollX])

  return (
    <View style={{ width, overflow: 'hidden' }}>
      <Animated.ScrollView
        ref={scrollRef}
        horizontal
        scrollEnabled={false}
        showsHorizontalScrollIndicator={false}
      >
        <Text
          style={style}
          numberOfLines={1}
          onLayout={(e) => setTextWidth(e.nativeEvent.layout.width)}
        >
          {text}
        </Text>
      </Animated.ScrollView>
    </View>
  )
}
