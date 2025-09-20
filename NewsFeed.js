import React, { useState } from 'react';
import { View, Text, FlatList, Button, StyleSheet } from 'react-native';

export default function NewsFeed() {
  const [news, setNews] = useState([
    { id: '1', title: 'React Native 0.73 Released 🚀' },
    { id: '2', title: 'Expo SDK 50 Now Available 📱' },
    { id: '3', title: 'AI Tools Are Changing the World 🤖' },
  ]);

  const addNews = () => {
    const newId = (news.length + 1).toString();
    const newItem = { id: newId, title: `Sample News Item #${newId}` };
    setNews([newItem, ...news]); // add new item at the top
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>News Feed</Text>
      <Button title="Add News" onPress={addNews} />
      <FlatList
        style={styles.list}
        data={news}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.newsText}>{item.title}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#fff',
    borderRadius: 10,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  list: {
    marginTop: 15,
  },
  card: {
    backgroundColor: '#f2f2f2',
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
  },
  newsText: {
    fontSize: 16,
  },
});