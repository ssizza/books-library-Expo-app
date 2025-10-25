import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TextInput, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Svg, Rect, Circle } from 'react-native-svg';
import { Book } from '../types';

const BOOKS: Book[] = [
  {
    id: '1',
    title: 'Book One',
    author: 'Author A',
    content: 'This is the full content of Book One. Chapter 1: Intro... Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
  },
  {
    id: '2',
    title: 'Book Two',
    author: 'Author B',
    content: 'This is the full content of Book Two. It was a dark and stormy night... Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
  },
  {
    id: '3',
    title: 'Book Three',
    author: 'Author C',
    content: 'Sample content for Book Three. Once upon a time... Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
  },
  {
    id: '4',
    title: 'Book Four',
    author: 'Author D',
    content: 'Dummy text for Book Four. Lorem ipsum dolor sit amet... Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
  },
  {
    id: '5',
    title: 'Book Five',
    author: 'Author E',
    content: 'Content for Book Five. The end is near... Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.',
  },
];

const BooksList: React.FC = () => {
  const router = useRouter();
  const [search, setSearch] = useState<string>('');

  const filteredBooks = BOOKS.filter(book =>
    book.title.toLowerCase().includes(search.toLowerCase())
  );

  const handleBookPress = (id: string) => {
    // Use type assertion to bypass TypeScript checking
    router.push(`/book/${id}` as any);
  };

  const renderBook = ({ item }: { item: Book }) => (
    <TouchableOpacity
      style={styles.bookItem}
      onPress={() => handleBookPress(item.id)}
    >
      <Svg height="80" width="60" viewBox="0 0 60 80" style={styles.cover}>
        <Rect x="0" y="0" width="60" height="80" fill="lightgray" />
        <Circle cx="30" cy="40" r="20" fill="blue" />
      </Svg>
      <View style={styles.bookInfo}>
        <Text style={styles.bookTitle}>{item.title}</Text>
        <Text style={styles.bookAuthor}>{item.author}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Books Library</Text>
      <TextInput
        style={styles.searchInput}
        placeholder="Search books..."
        value={search}
        onChangeText={setSearch}
      />
      <FlatList
        data={filteredBooks}
        renderItem={renderBook}
        keyExtractor={item => item.id}
        ListEmptyComponent={<Text style={styles.emptyText}>No books found.</Text>}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 10 },
  searchInput: { 
    borderWidth: 1, 
    borderColor: 'gray', 
    padding: 10, 
    borderRadius: 5, 
    marginBottom: 20 
  },
  bookItem: { 
    flexDirection: 'row', 
    marginBottom: 15, 
    alignItems: 'center' 
  },
  cover: { marginRight: 15 },
  bookInfo: { flex: 1 },
  bookTitle: { fontSize: 18, fontWeight: 'bold' },
  bookAuthor: { fontSize: 14, color: 'gray' },
  emptyText: { textAlign: 'center', marginTop: 20, fontSize: 16 }
});

export default BooksList;