//StAuth10244: I Xiaodong Cao, 000911762 certify that this material is my original work. No other person's work has been used without due acknowledgement. I have not made my work available to anyone else
import { useState, useEffect } from 'react';
import { StyleSheet, Text, View, FlatList, TouchableOpacity, Alert, RefreshControl, StatusBar } from 'react-native';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';
import { colors } from './styles/colors';
import MovieItem from './components/MovieItem';
import MovieForm from './components/MovieForm';
import { getAllMovies, createMovie, updateMovie, deleteMovie, deleteAllMovies} from './api/movieApi';

export default function App() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [formVisible, setFormVisible] = useState(false);
  const [editingMovie, setEditingMovie] = useState(null);

  // Load movies on app start
  useEffect(() => {
    loadMovies();
  }, []);

  const loadMovies = async () => {
    try {
      const data = await getAllMovies();
      setMovies(data);
    } catch (error) {
      Alert.alert('Error', 'Failed to load movies');
      console.error(error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    loadMovies();
  };

  const handleAddMovie = () => {
    setEditingMovie(null);
    setFormVisible(true);
  };

  const handleEditMovie = (movie) => {
    setEditingMovie(movie);
    setFormVisible(true);
  };

  const handleFormSubmit = async (movieData) => {
    try {
      if (editingMovie) {
        await updateMovie(editingMovie.id, movieData);
        Alert.alert('Success', 'Movie updated successfully');
      } else {
        await createMovie(movieData);
        Alert.alert('Success', 'Movie added successfully');
      }
      setFormVisible(false);
      setEditingMovie(null);
      loadMovies();
    } catch (error) {
      Alert.alert('Error', 'Failed to save movie');
      console.error(error);
    }
  };

  const handleFormCancel = () => {
    setFormVisible(false);
    setEditingMovie(null);
  };

  const handleDeleteMovie = (id) => {
    Alert.alert(
      'Delete Movie',
      'Are you sure you want to delete this movie?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteMovie(id);
              loadMovies();
            } catch (error) {
              Alert.alert('Error', 'Failed to delete movie');
              console.error(error);
            }
          },
        },
      ]
    );
  };

  const handleDeleteAll = () => {
    Alert.alert(
      'Delete All Movies',
      'Are you sure you want to delete ALL movies? This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete All',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteAllMovies();
              loadMovies();
              Alert.alert('Success', 'All movies deleted');
            } catch (error) {
              Alert.alert('Error', 'Failed to delete movies');
              console.error(error);
            }
          },
        },
      ]
    );
  };

  const renderEmptyList = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyText}>No movies in your collection</Text>
      <Text style={styles.emptySubtext}>Tap "Add Movie" to get started</Text>
    </View>
  );

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Movies</Text>
        <Text style={styles.headerSubtitle}>{movies.length} films</Text>
      </View>

      {/* Action Buttons */}
      <View style={styles.actionBar}>
        <TouchableOpacity style={styles.addButton} onPress={handleAddMovie}>
          <Text style={styles.addButtonText}>+ Add Movie</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.deleteAllButton} onPress={handleDeleteAll}>
          <Text style={styles.deleteAllButtonText}>Delete All</Text>
        </TouchableOpacity>
      </View>

      {/* Movie List */}
      <FlatList
        data={movies}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <MovieItem
            movie={item}
            onEdit={handleEditMovie}
            onDelete={handleDeleteMovie}
          />
        )}
        contentContainerStyle={styles.list}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={colors.primary}
          />
        }
        ListEmptyComponent={!loading && renderEmptyList()}
      />

        {/* Movie Form Modal */}
        <MovieForm
          visible={formVisible}
          movie={editingMovie}
          onSubmit={handleFormSubmit}
          onCancel={handleFormCancel}
        />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    padding: 20,
    paddingTop: 10,
    borderBottomWidth: 1,
    borderBottomColor: colors.backgroundLight,
  },
  headerTitle: {
    color: colors.primary,
    fontSize: 32,
    fontWeight: 'bold',
  },
  headerSubtitle: {
    color: colors.textSecondary,
    fontSize: 14,
    marginTop: 4,
  },
  actionBar: {
    flexDirection: 'row',
    padding: 15,
    gap: 10,
  },
  addButton: {
    flex: 1,
    backgroundColor: colors.primary,
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  addButtonText: {
    color: colors.background,
    fontSize: 16,
    fontWeight: '600',
  },
  deleteAllButton: {
    backgroundColor: colors.backgroundLight,
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.danger,
  },
  deleteAllButtonText: {
    color: colors.danger,
    fontSize: 16,
    fontWeight: '600',
  },
  list: {
    padding: 15,
    paddingTop: 5,
  },
  emptyContainer: {
    alignItems: 'center',
    marginTop: 50,
  },
  emptyText: {
    color: colors.text,
    fontSize: 18,
    marginBottom: 8,
  },
  emptySubtext: {
    color: colors.textSecondary,
    fontSize: 14,
  },
});
