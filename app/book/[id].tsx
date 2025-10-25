import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Book } from '../../types';

const BOOKS: Book[] = [
  {
    id: '1',
    title: 'Book One',
    author: 'Author A',
    content: 'This is the full content of Book One. Chapter 1: Intro... Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
  },
  {
    id: '2',
    title: 'Book Two',
    author: 'Author B',
    content: 'This is the full content of Book Two. It was a dark and stormy night... Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
  },
  {
    id: '3',
    title: 'Book Three',
    author: 'Author C',
    content: 'Sample content for Book Three. Once upon a time... Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
  },
  {
    id: '4',
    title: 'Book Four',
    author: 'Author D',
    content: 'Dummy text for Book Four. Lorem ipsum dolor sit amet... Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.',
  },
  {
    id: '5',
    title: 'Book Five',
    author: 'Author E',
    content: 'Content for Book Five. The end is near... Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium. Totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.',
  },
];

const BookDetail: React.FC = () => {
  const { id } = useLocalSearchParams();
  
  const book = BOOKS.find(b => b.id === id);

  if (!book) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Book not found</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>{book.title}</Text>
      <Text style={styles.author}>By {book.author}</Text>
      <Text style={styles.content}>{book.content}</Text>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    padding: 20, 
    backgroundColor: '#fff' 
  },
  title: { 
    fontSize: 24, 
    fontWeight: 'bold', 
    marginBottom: 10 
  },
  author: { 
    fontSize: 16, 
    color: 'gray', 
    marginBottom: 20 
  },
  content: { 
    fontSize: 16, 
    lineHeight: 24 
  },
  errorText: { 
    fontSize: 18, 
    textAlign: 'center', 
    marginTop: 50 
  }
});

export default BookDetail;