// app/dogs.js
import { Image, ScrollView, StyleSheet, Text } from 'react-native';

export default function DogsScreen() {
  // Example dog image URLs
  const dogImages = [
    'https://images.dog.ceo/breeds/husky/n02110185_1469.jpg',
    'https://images.dog.ceo/breeds/labrador/n02099712_3018.jpg',
    'https://images.dog.ceo/breeds/beagle/n02088364_11136.jpg',
  ];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Dogs!</Text>
      {dogImages.map((url, index) => (
        <Image key={index} source={{ uri: url }} style={styles.image} />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  title: {
    fontSize: 28,
    marginBottom: 20,
  },
  image: {
    width: 300,
    height: 300,
    marginBottom: 20,
    borderRadius: 10,
  },
});