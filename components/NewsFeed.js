import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';

const newsData = [
  { id: '1', title: 'Breaking News: React Native is awesome!' },
  { id: '2', title: 'New update available for Expo CLI' },
  { id: '3', title: 'Learn Git branching in simple steps' },
];

const NewsFeed = () => {
  return (
    <View style={styles.container}>
      <FlatList
        data={newsData}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Text style={styles.newsItem}>{item.title}</Text>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  newsItem: { fontSize: 18, padding: 10, borderBottomWidth: 1, borderBottomColor: '#ddd' },
});

export default NewsFeed;