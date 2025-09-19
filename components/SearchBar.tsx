import { Colors } from '@/constants/Colors'
import { useRouter } from 'expo-router'
import React, { useState } from 'react'
import { Pressable, StyleSheet, TextInput, View } from 'react-native'
import { IconSymbol } from './ui/IconSymbol'

type SearchBarProps = {
  defaultQuery?: string
}
function SearchBar({ defaultQuery = '' }: SearchBarProps) {
  const [query, setQuery] = useState<string>(defaultQuery)
  const router = useRouter()

  const handleSearch = () => {
    if (query.trim().length > 0) {
      router.push({
        pathname: '/home/play/search',
        params: { query },
      })
    }
  }
  return (
    <View style={styles.textInputContainer}>
      <TextInput
        placeholder="Search your songs..."
        style={{ width: '100%', paddingRight: 30, color: `${Colors.light.smoke}` }}
        placeholderTextColor={Colors.light.smoke}
        value={query}
        onChangeText={(text) => setQuery(text)}
        onSubmitEditing={handleSearch} // khi nhấn Enter
        autoCorrect={false}
        returnKeyType="search"
      />
      <Pressable onPress={handleSearch} style={{ position: 'absolute', right: 10, padding: 5 }}>
        <IconSymbol name="search" color={Colors.light.smoke} size={20} />
      </Pressable>
    </View>
  )
}

export default SearchBar
const styles = StyleSheet.create({
  textInputContainer: {
    backgroundColor: 'gray',
    borderRadius: 8,
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
  },
})
