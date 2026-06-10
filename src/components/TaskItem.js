// src/components/TaskItem.js

import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function TaskItem({ task, onToggle, onDelete }) {
  return (
    <View style={[styles.card, task.completed && styles.completedCard]}>
      <TouchableOpacity
        style={styles.left}
        onPress={() => onToggle(task.id, !task.completed)}
      >
        <View style={[styles.checkCircle, task.completed && styles.checkCircleDone]}>
          <Text style={styles.checkText}>{task.completed ? '✓' : ''}</Text>
        </View>

        <View style={styles.textArea}>
          <Text style={[styles.title, task.completed && styles.completedText]}>
            {task.title}
          </Text>
          <Text style={styles.status}>
            {task.completed ? 'Selesai' : 'Belum selesai'}
          </Text>
        </View>
      </TouchableOpacity>

      <TouchableOpacity style={styles.deleteButton} onPress={() => onDelete(task.id)}>
        <Text style={styles.deleteText}>Hapus</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFE4E1',
    borderRadius: 20,
    padding: 14,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E7B7A0',
  },
  completedCard: {
    backgroundColor: '#F7D9C4',
  },
  left: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 2,
    borderColor: '#8B5E3C',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    backgroundColor: '#FFF7F2',
  },
  checkCircleDone: {
    backgroundColor: '#8B5E3C',
  },
  checkText: {
    color: '#FFF7F2',
    fontWeight: '900',
  },
  textArea: {
    flex: 1,
  },
  title: {
    color: '#4A2C2A',
    fontSize: 16,
    fontWeight: '800',
  },
  completedText: {
    textDecorationLine: 'line-through',
    color: '#8B5E3C',
  },
  status: {
    color: '#A0526D',
    marginTop: 3,
    fontSize: 12,
  },
  deleteButton: {
    backgroundColor: '#A0526D',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 14,
  },
  deleteText: {
    color: '#FFF7F2',
    fontWeight: '900',
  },
});