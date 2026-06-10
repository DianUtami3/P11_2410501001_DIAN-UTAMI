// src/screens/TaskListScreen.js

import React, { useEffect, useMemo, useState } from 'react';
import {
  Alert,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
} from 'firebase/firestore';
import { auth, db } from '../firebase/config';
import TaskItem from '../components/TaskItem';

export default function TaskListScreen() {
  const [tasks, setTasks] = useState([]);
  const [taskText, setTaskText] = useState('');

  const currentUser = auth.currentUser;

  useEffect(() => {
    if (!currentUser) return;

    const tasksRef = collection(db, 'users', currentUser.uid, 'tasks');
    const q = query(tasksRef, orderBy('createdAt', 'desc'));

    const unsubscribe = onSnapshot(
      q,
      snapshot => {
        const data = snapshot.docs.map(document => ({
          id: document.id,
          ...document.data(),
        }));

        setTasks(data);
      },
      error => {
        Alert.alert('Error mengambil tugas', error.message);
      }
    );

    return () => unsubscribe();
  }, [currentUser]);

  const stats = useMemo(() => {
    const total = tasks.length;
    const done = tasks.filter(task => task.completed).length;
    const pending = total - done;

    return { total, done, pending };
  }, [tasks]);

  const addTask = async () => {
    if (!taskText.trim()) {
      Alert.alert('Peringatan', 'Isi tugas terlebih dahulu.');
      return;
    }

    try {
      await addDoc(collection(db, 'users', currentUser.uid, 'tasks'), {
        title: taskText.trim(),
        completed: false,
        createdAt: serverTimestamp(),
      });

      setTaskText('');
    } catch (error) {
      Alert.alert('Gagal menambah tugas', error.message);
    }
  };

  const toggleTask = async (taskId, completed) => {
    try {
      await updateDoc(doc(db, 'users', currentUser.uid, 'tasks', taskId), {
        completed,
      });
    } catch (error) {
      Alert.alert('Gagal update tugas', error.message);
    }
  };

  const deleteTask = async taskId => {
    try {
      await deleteDoc(doc(db, 'users', currentUser.uid, 'tasks', taskId));
    } catch (error) {
      Alert.alert('Gagal hapus tugas', error.message);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.page}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={90}
    >
      <View style={styles.headerCard}>
        <Text style={styles.title}>My To-do List</Text>
        <Text style={styles.subtitle}>
          Kelola tugas pribadi dengan Firestore CRUD.
        </Text>

        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>{stats.total}</Text>
            <Text style={styles.statLabel}>Total</Text>
          </View>

          <View style={styles.statBox}>
            <Text style={styles.statNumber}>{stats.done}</Text>
            <Text style={styles.statLabel}>Selesai</Text>
          </View>

          <View style={styles.statBox}>
            <Text style={styles.statNumber}>{stats.pending}</Text>
            <Text style={styles.statLabel}>Belum</Text>
          </View>
        </View>
      </View>

      <View style={styles.inputCard}>
        <TextInput
          style={styles.input}
          placeholder="Tulis tugas baru..."
          placeholderTextColor="#B08978"
          value={taskText}
          onChangeText={setTaskText}
        />

        <TouchableOpacity style={styles.addButton} onPress={addTask}>
          <Text style={styles.addButtonText}>Tambah</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={tasks}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TaskItem task={item} onToggle={toggleTask} onDelete={deleteTask} />
        )}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Belum ada tugas. Tambahkan tugas pertama kamu.</Text>
        }
      />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: '#FFF7F2',
    padding: 18,
  },
  headerCard: {
    backgroundColor: '#8B5E3C',
    borderRadius: 28,
    padding: 20,
    marginBottom: 16,
  },
  title: {
    color: '#FFF7F2',
    fontSize: 28,
    fontWeight: '900',
  },
  subtitle: {
    color: '#FFD6D6',
    marginTop: 6,
    marginBottom: 18,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  statBox: {
    flex: 1,
    backgroundColor: '#FFF7F2',
    padding: 12,
    borderRadius: 18,
    alignItems: 'center',
  },
  statNumber: {
    color: '#6B3F2B',
    fontSize: 22,
    fontWeight: '900',
  },
  statLabel: {
    color: '#A0526D',
    fontSize: 12,
    fontWeight: '700',
  },
  inputCard: {
    backgroundColor: '#FFE4E1',
    borderRadius: 22,
    padding: 12,
    marginBottom: 16,
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: '#E7B7A0',
  },
  input: {
    flex: 1,
    backgroundColor: '#FFF7F2',
    borderRadius: 16,
    paddingHorizontal: 14,
    color: '#4A2C2A',
  },
  addButton: {
    backgroundColor: '#A0526D',
    paddingHorizontal: 16,
    justifyContent: 'center',
    borderRadius: 16,
    marginLeft: 8,
  },
  addButtonText: {
    color: '#FFF7F2',
    fontWeight: '900',
  },
  listContent: {
    paddingBottom: 40,
  },
  emptyText: {
    textAlign: 'center',
    color: '#8B5E3C',
    marginTop: 40,
    lineHeight: 22,
  },
});