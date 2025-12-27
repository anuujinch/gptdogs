import { Stack, useRouter } from 'expo-router';
import { Button } from 'react-native';

export default function RootLayout() {

  const router = useRouter();
  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen 
        name="mirror-camera" 
        options={{ 
          title: 'Mirror Camera',
          headerShown: false 
        }} 
      />
      <Stack.Screen 
        name="wardrobe-assessment" 
        options={{ 
          title: 'Wardrobe Assessment',
          headerShown: false 
        }} 
      />
      <Stack.Screen 
        name="outfit-recommendations" 
        options={{ 
          title: 'Outfit Recommendations',
          headerShown: false 
        }} 
      />

      <Stack.Screen
        name="index"
        options={{
          headerRight: () => (
            <Button title="Dogs" onPress={() => router.push('/dogs')} />
          ),
        }}
      />

    </Stack>

    
  );
}