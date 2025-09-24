import { useColorScheme } from '@/hooks/useColorScheme'
import { Stack } from 'expo-router'
import React from 'react'

export default function PlayListScreen() {
  const colorScheme = useColorScheme()

  return (
    <Stack screenOptions={{ headerShown: true }}>
      <Stack.Screen name="index" options={{ title: 'Playlist', headerShown: false }} />
      {/* <Stack.Screen name="search" options={{ title: 'Search', headerShown: false }} /> */}
    </Stack>
  )
}
