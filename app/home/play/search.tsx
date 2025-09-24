import Songs from '@/components/search/Songs'
import SearchBar from '@/components/SearchBar'
import DefaultView from '@/components/ui/DefaultView'
import { IconSymbol } from '@/components/ui/IconSymbol'
import { useLocalSearchParams, useRouter } from 'expo-router'
import { useState } from 'react'
import { ActivityIndicator, Dimensions, FlatList, Pressable, StyleSheet, View } from 'react-native'

const { height } = Dimensions.get('window')
export default function SearchScreen() {
  const { query } = useLocalSearchParams<{ query?: string }>()
  const [loading, setLoading] = useState<boolean>(true)
  const router = useRouter()
  const data = Array.from({ length: 50 }, (_, i) => ({ id: i }))

  return (
    <DefaultView>
      <View style={styles.headerContainer}>
        <Pressable onPress={() => router.back()}>
          <IconSymbol name="arrow-back" color={'white'} />
        </Pressable>
        <View style={{ width: '90%' }}>
          <SearchBar
            defaultQuery={query}
            mode="replace"
            // loading={loading}
            setLoading={setLoading}
          />
        </View>
      </View>

      <View>
        {loading ? (
          <View style={{ height: height * 0.8, justifyContent: 'center', alignItems: 'center' }}>
            <ActivityIndicator size={40} color={'#ccc'} />
          </View>
        ) : (
          <FlatList
            data={data}
            keyExtractor={(item) => item.id.toString()}
            renderItem={() => <Songs />}
            showsVerticalScrollIndicator={false}
          />
        )}
      </View>
    </DefaultView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
  },
  headerContainer: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  query: {
    fontSize: 16,
    color: '#666',
  },
})
