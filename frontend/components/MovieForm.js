//StAuth10244: I Xiaodong Cao, 000911762 certify that this material is my original work. No other person's work has been used without due acknowledgement. I have not made my work available to anyone else
import { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Modal, ScrollView} from 'react-native';
import { colors } from '../styles/colors';

export default function MovieForm({ visible, movie, onSubmit, onCancel }) {
  const [name, setName] = useState('');
  const [year, setYear] = useState('');
  const [genres, setGenres] = useState('');
  const [director, setDirector] = useState('');
  const [language, setLanguage] = useState('');

  const isEditing = movie !== null;

  useEffect(() => {
    if (movie) {
      setName(movie.name || '');
      setYear(movie.year ? String(movie.year) : '');
      setGenres(movie.genres || '');
      setDirector(movie.director || '');
      setLanguage(movie.language || '');
    } else {
      setName('');
      setYear('');
      setGenres('');
      setDirector('');
      setLanguage('');
    }
  }, [movie]);

  const handleSubmit = () => {
    if (!name.trim()) {
      alert('Movie name is required');
      return;
    }

    const movieData = {
      name: name.trim(),
      year: year ? parseInt(year, 10) : null,
      genres: genres.trim(),
      director: director.trim(),
      language: language.trim(),
    };

    onSubmit(movieData);
  };

  return (
    <Modal visible={visible} animationType="slide" transparent={true}>
      <View style={styles.overlay}>
        <View style={styles.container}>
          <Text style={styles.title}>
            {isEditing ? 'Edit Movie' : 'Add Movie'}
          </Text>

          <ScrollView style={styles.form}>
            <Text style={styles.label}>Movie Name *</Text>
            <TextInput
              style={styles.input}
              value={name}
              onChangeText={setName}
              placeholder="Enter movie name"
              placeholderTextColor={colors.textSecondary}
            />

            <Text style={styles.label}>Year</Text>
            <TextInput
              style={styles.input}
              value={year}
              onChangeText={setYear}
              placeholder="Enter release year"
              placeholderTextColor={colors.textSecondary}
              keyboardType="numeric"
            />

            <Text style={styles.label}>Director</Text>
            <TextInput
              style={styles.input}
              value={director}
              onChangeText={setDirector}
              placeholder="Enter director name"
              placeholderTextColor={colors.textSecondary}
            />

            <Text style={styles.label}>Genres</Text>
            <TextInput
              style={styles.input}
              value={genres}
              onChangeText={setGenres}
              placeholder="Enter genres"
              placeholderTextColor={colors.textSecondary}
            />

            <Text style={styles.label}>Language</Text>
            <TextInput
              style={styles.input}
              value={language}
              onChangeText={setLanguage}
              placeholder="Enter language"
              placeholderTextColor={colors.textSecondary}
            />
          </ScrollView>

          <View style={styles.buttons}>
            <TouchableOpacity style={styles.cancelButton} onPress={onCancel}>
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
              <Text style={styles.submitButtonText}>
                {isEditing ? 'Update' : 'Add'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    backgroundColor: colors.background,
    borderRadius: 12,
    padding: 20,
    width: '90%',
    maxHeight: '80%',
    borderWidth: 1,
    borderColor: colors.primary,
  },
  title: {
    color: colors.primary,
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  form: {
    marginBottom: 20,
  },
  label: {
    color: colors.text,
    fontSize: 14,
    marginBottom: 5,
    fontWeight: '600',
  },
  input: {
    backgroundColor: colors.backgroundLight,
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
    color: colors.text,
    fontSize: 16,
    borderWidth: 1,
    borderColor: colors.backgroundLight,
  },
  buttons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
  cancelButton: {
    flex: 1,
    backgroundColor: colors.backgroundLight,
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  cancelButtonText: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '600',
  },
  submitButton: {
    flex: 1,
    backgroundColor: colors.primary,
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  submitButtonText: {
    color: colors.background,
    fontSize: 16,
    fontWeight: '600',
  },
});
