//StAuth10244: I Xiaodong Cao, 000911762 certify that this material is my original work. No other person's work has been used without due acknowledgement. I have not made my work available to anyone else
import { useState, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Modal, Pressable } from 'react-native';
import { colors } from '../styles/colors';

export default function MovieItem({ movie, onEdit, onDelete }) {
  const [menuVisible, setMenuVisible] = useState(false);
  const [menuPosition, setMenuPosition] = useState({ top: 0, right: 0 });
  const buttonRef = useRef(null);

  const showMenu = () => {
    buttonRef.current.measureInWindow((x, y, width, height) => {
      setMenuPosition({
        top: y + height,
        right: 20,
      });
      setMenuVisible(true);
    });
  };

  const handleEdit = () => {
    setMenuVisible(false);
    onEdit(movie);
  };

  const handleDelete = () => {
    setMenuVisible(false);
    onDelete(movie.id);
  };

  return (
    <View style={styles.container}>
      <View style={styles.info}>
        <Text style={styles.title}>{movie.name}</Text>
        <Text style={styles.details}>
          {movie.year} | {movie.director}
        </Text>
        <Text style={styles.meta}>
          {movie.genres} | {movie.language}
        </Text>
      </View>

      {/* Kebab Menu Button */}
      <TouchableOpacity
        ref={buttonRef}
        style={styles.menuButton}
        onPress={showMenu}
      >
        <Text style={styles.menuDots}>&#8942;</Text>
      </TouchableOpacity>

      {/* Dropdown Menu */}
      <Modal
        visible={menuVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setMenuVisible(false)}
      >
        <Pressable style={styles.overlay} onPress={() => setMenuVisible(false)}>
          <View style={[styles.dropdown, { top: menuPosition.top, right: menuPosition.right }]}>
            <TouchableOpacity style={styles.menuItem} onPress={handleEdit}>
              <Text style={styles.editText}>Edit</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.menuItem} onPress={handleDelete}>
              <Text style={styles.deleteText}>Delete</Text>
            </TouchableOpacity>
          </View>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.backgroundLight,
    borderRadius: 8,
    padding: 15,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderLeftWidth: 4,
    borderLeftColor: colors.primary,
  },
  info: {
    flex: 1,
    marginRight: 10,
  },
  title: {
    color: colors.text,
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  details: {
    color: colors.primary,
    fontSize: 14,
    marginBottom: 2,
  },
  meta: {
    color: colors.textSecondary,
    fontSize: 12,
  },
  menuButton: {
    padding: 8,
  },
  menuDots: {
    color: colors.text,
    fontSize: 20,
    fontWeight: 'bold',
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
  },
  dropdown: {
    position: 'absolute',
    backgroundColor: colors.backgroundLight,
    borderRadius: 8,
    paddingVertical: 8,
    minWidth: 120,
    borderWidth: 1,
    borderColor: colors.primary,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  menuItem: {
    paddingVertical: 12,
    paddingHorizontal: 20,
  },
  editText: {
    color: colors.text,
    fontSize: 16,
  },
  deleteText: {
    color: colors.danger,
    fontSize: 16,
  },
});
