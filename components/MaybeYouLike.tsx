import React from 'react'
import { Dimensions, FlatList, Image, StyleSheet, Text, View } from 'react-native'

const { width } = Dimensions.get('window')

const IMAGE_WIDTH = 150
const IMAGE_MARGIN = 10
const SNAP_INTERVAL = IMAGE_WIDTH + IMAGE_MARGIN
const data = [
  { id: '1', image: require('../assets/slide/1.jpg'), title: 'Ảnh 1' },
  { id: '2', image: require('../assets/slide/2.jpg'), title: 'Ảnh 2' },
  { id: '3', image: require('../assets/slide/3.jpg'), title: 'Ảnh 3' },
  { id: '4', image: require('../assets/slide/1.jpg'), title: 'Ảnh 4' },
  { id: '5', image: require('../assets/slide/2.jpg'), title: 'Ảnh 5' },
  { id: '6', image: require('../assets/slide/3.jpg'), title: 'Ảnh 6' },
]
export default function MaybeYouLike() {
  return (
    <View style={styles.container}>
      <Text style={styles.headerTitle}>May be you like {'   >'}</Text>
      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={item.image} style={styles.image} />
            <Text style={styles.text}>{item.title}</Text>
          </View>
        )}
        horizontal
        showsHorizontalScrollIndicator={false}
        decelerationRate="fast"
        snapToInterval={SNAP_INTERVAL}
        snapToAlignment="center"
        getItemLayout={(_, index) => ({
          length: SNAP_INTERVAL,
          offset: SNAP_INTERVAL * index,
          index,
        })}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    height: 250, // chiều cao slider
    marginTop: 40,
    rowGap: 10,
  },
  card: {
    width: IMAGE_WIDTH,
    marginRight: IMAGE_MARGIN,
    alignItems: 'flex-start',
    rowGap: 10,
  },
  image: {
    width: IMAGE_WIDTH,
    height: 150,
    marginRight: IMAGE_MARGIN,
    borderRadius: 10,
    resizeMode: 'cover',
  },
  headerTitle: {
    color: 'white',
    fontSize: 18,
  },
  text: {
    fontSize: 16,
    fontWeight: '600',
    color: 'white',
  },
})
