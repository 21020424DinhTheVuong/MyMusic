import { Colors } from '@/constants/Colors'
import { useEffect, useRef, useState } from 'react'
import { Dimensions, Image, ScrollView, StyleSheet, View } from 'react-native'
const { width } = Dimensions.get('window')

const images = [
  require('../assets/slide/1.jpg'),
  require('../assets/slide/2.jpg'),
  require('../assets/slide/3.jpg'),
]
export default function SlidingAnimated() {
  const scrollRef = useRef<ScrollView>(null)
  const [index, setIndex] = useState(1)

  const data = [images[images.length - 1], ...images, images[0]]

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => prev + 1)
      scrollRef.current?.scrollTo({
        x: width * (index + 1),
        animated: true,
      })
    }, 3000)

    return () => clearInterval(timer)
  }, [index])

  const handleScrollEnd = (e: any) => {
    const contentOffsetX = e.nativeEvent.contentOffset.x
    const newIndex = Math.round(contentOffsetX / width)

    if (newIndex === 0) {
      scrollRef.current?.scrollTo({ x: width * images.length, animated: false })
      setIndex(images.length)
    } else if (newIndex === images.length + 1) {
      scrollRef.current?.scrollTo({ x: width, animated: false })
      setIndex(1)
    } else {
      setIndex(newIndex)
    }
  }

  return (
    <View style={styles.container}>
      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleScrollEnd}
        contentOffset={{ x: width, y: 0 }} // start từ slide thật
        style={{ borderRadius: 15 }}
      >
        {data.map((img, i) => (
          <Image key={i} source={img} style={styles.image} />
        ))}
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.light.background,
    marginTop: 25,
    height: 200,
    borderRadius: 15,
  },
  image: {
    width,
    height: 200,
    resizeMode: 'stretch',
  },
})
