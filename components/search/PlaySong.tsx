import React from 'react'
import { StyleSheet, View } from 'react-native'
import Modal from 'react-native-modal'
type PlaySongProps = {
  visible: boolean
  onClose: () => void
  children: React.ReactNode
}
export default function PlaySong({ visible, onClose, children }: PlaySongProps) {
  return (
    <Modal
      isVisible={visible} // hiển thị modal
      onBackdropPress={onClose} // nhấn ngoài
      onBackButtonPress={onClose} // Android back
      swipeDirection="down" // vuốt xuống
      onSwipeComplete={onClose} // sau khi swipe xong thì đóng
      style={styles.modalContainer}
      propagateSwipe={true} // cho phép scroll bên trong modal
    >
      <View style={styles.modalContent}>{children}</View>
    </Modal>
  )
}

const styles = StyleSheet.create({
  modalContainer: {
    justifyContent: 'flex-end',
    margin: 0,
  },
  modalContent: {
    backgroundColor: 'white',
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    // padding: 20,
    height: '95%',
  },
})
