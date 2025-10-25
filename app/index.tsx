import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Dimensions, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Svg, Circle, Rect } from 'react-native-svg';
import type { ScrollViewProps } from 'react-native';

const { width } = Dimensions.get('window');

const Onboarding: React.FC = () => {
  const router = useRouter();
  const [currentPage, setCurrentPage] = useState<number>(0);

  const handleScroll: ScrollViewProps['onScroll'] = (event) => {
    const offset = event.nativeEvent.contentOffset.x;
    setCurrentPage(Math.round(offset / width));
  };

  const handleGetStarted = () => {
    // Use the router to navigate to books screen
    router.push('/books' as any);
  };

  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        style={styles.scrollView}
      >
        <View style={styles.page}>
          <Svg height="200" width="200" viewBox="0 0 100 100">
            <Circle cx="50" cy="50" r="40" stroke="black" strokeWidth="2.5" fill="lightblue" />
            <Rect x="30" y="30" width="40" height="40" fill="yellow" />
          </Svg>
          <Text style={styles.title}>Welcome to Books Library!</Text>
          <Text style={styles.subtitle}>Discover amazing books.</Text>
        </View>

        <View style={styles.page}>
          <Svg height="200" width="200" viewBox="0 0 100 100">
            <Rect x="10" y="10" width="80" height="80" fill="green" />
            <Circle cx="50" cy="50" r="30" fill="white" />
          </Svg>
          <Text style={styles.title}>Search and Explore</Text>
          <Text style={styles.subtitle}>Find books easily with search.</Text>
        </View>

        <View style={styles.page}>
          <Svg height="200" width="200" viewBox="0 0 100 100">
            <Circle cx="50" cy="50" r="45" fill="orange" />
            <Rect x="40" y="40" width="20" height="20" fill="black" />
          </Svg>
          <Text style={styles.title}>Read Anytime</Text>
          <Text style={styles.subtitle}>Enjoy reading on the go.</Text>
        </View>
      </ScrollView>

      <View style={styles.dots}>
        {[0, 1, 2].map((index) => (
          <View
            key={index}
            style={[styles.dot, { backgroundColor: currentPage === index ? 'blue' : 'gray' }]}
          />
        ))}
      </View>

      {currentPage === 2 && (
        <TouchableOpacity style={styles.button} onPress={handleGetStarted}>
          <Text style={styles.buttonText}>Get Started</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  scrollView: { flex: 1 },
  page: { width, justifyContent: 'center', alignItems: 'center', padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', marginVertical: 10 },
  subtitle: { fontSize: 16, textAlign: 'center' },
  dots: { flexDirection: 'row', justifyContent: 'center', marginVertical: 20 },
  dot: { width: 10, height: 10, borderRadius: 5, marginHorizontal: 5 },
  button: { backgroundColor: 'blue', padding: 15, borderRadius: 5, margin: 20 },
  buttonText: { color: 'white', fontSize: 18, textAlign: 'center' },
});

export default Onboarding;