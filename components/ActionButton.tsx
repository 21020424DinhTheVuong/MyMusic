import React from 'react'
import { Image, StyleSheet, Text, View } from 'react-native'

export default function ActionButton() {
  return (
    <View style={styles.container}>
      <View style={styles.buttonContainer}>
        <View style={[styles.actionButtonIconContainer, { backgroundColor: '#feb5b1' }]}>
          <Image
            source={require('../assets/action-button/music.png')}
            style={styles.actionButtonIcon}
          />
        </View>
        <Text style={styles.textStyle}>New songs</Text>
      </View>
      <View style={styles.buttonContainer}>
        <View style={[styles.actionButtonIconContainer, { backgroundColor: '#774ffa' }]}>
          <Image
            source={require('../assets/action-button/micro.png')}
            style={styles.actionButtonIcon}
          />
        </View>
        <Text style={styles.textStyle}>Artists</Text>
      </View>
      <View style={styles.buttonContainer}>
        <View style={[styles.actionButtonIconContainer, { backgroundColor: '#fe826c' }]}>
          <Image
            source={require('../assets/action-button/star.png')}
            style={styles.actionButtonIcon}
          />
        </View>
        <Text style={styles.textStyle}>Top 100</Text>
      </View>
      <View style={styles.buttonContainer}>
        <View style={[styles.actionButtonIconContainer, { backgroundColor: '#2d909f' }]}>
          <Image
            source={require('../assets/action-button/multimedia.png')}
            style={styles.actionButtonIcon}
          />
        </View>
        <Text style={styles.textStyle}>Top MV</Text>
      </View>
      <View style={styles.buttonContainer}>
        <View style={[styles.actionButtonIconContainer, { backgroundColor: '#85c94c' }]}>
          <Image
            source={require('../assets/action-button/musicalgenre.png')}
            style={styles.actionButtonIcon}
          />
        </View>
        <Text style={styles.textStyle}>Genre</Text>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    display: 'flex',
    flexDirection: 'row',
    marginTop: 30,
    // justifyContent: 'space-around'   ,
    columnGap: 0,
  },
  buttonContainer: {
    height: 75,
    width: 78,
    // padding: 5,
    rowGap: 5,
    alignItems: 'center',
  },
  actionButtonIconContainer: {
    height: 50,
    width: 50,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
  },
  actionButtonIcon: {
    height: 20,
    width: 20,
    borderRadius: 10,
    color: 'white',
  },
  textStyle: {
    color: 'white',
    fontSize: 13,
  },
})
