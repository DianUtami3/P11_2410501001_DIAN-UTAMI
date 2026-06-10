// src/screens/RegisterScreen.js

import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { auth, db } from '../firebase/config';

export default function RegisterScreen({ navigation }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleRegister = async () => {
    if (!name.trim() || !email.trim() || !password.trim()) {
      Alert.alert('Peringatan', 'Nama, email, dan password wajib diisi.');
      return;
    }

    if (password.length < 6) {
      Alert.alert('Peringatan', 'Password minimal 6 karakter.');
      return;
    }

    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email.trim(),
        password
      );

      const userId = userCredential.user.uid;
      const dummyAvatar = 'https://i.pravatar.cc/150?u=' + userId;

      await updateProfile(userCredential.user, {
        displayName: name.trim(),
      });

      await setDoc(doc(db, 'users', userId), {
        uid: userId,
        name: name.trim(),
        email: email.trim(),
        photoURL: dummyAvatar,
        createdAt: serverTimestamp(),
      });

      Alert.alert('Berhasil', 'Akun berhasil dibuat.');
    } catch (error) {
      Alert.alert('Register gagal', error.message);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.page}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.card}>
        <Text style={styles.logo}>🧁📝</Text>
        <Text style={styles.appTitle}>Buat Akun</Text>
        <Text style={styles.subtitle}>Daftar untuk mulai mengelola tugas dan chat</Text>

        <Text style={styles.label}>Nama</Text>
        <TextInput
          placeholder="Masukkan nama"
          placeholderTextColor="#B08978"
          style={styles.input}
          value={name}
          onChangeText={setName}
        />

        <Text style={styles.label}>Email</Text>
        <TextInput
          placeholder="Masukkan email"
          placeholderTextColor="#B08978"
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
        />

        <Text style={styles.label}>Password</Text>
        <TextInput
          placeholder="Minimal 6 karakter"
          placeholderTextColor="#B08978"
          style={styles.input}
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <TouchableOpacity style={styles.primaryButton} onPress={handleRegister}>
          <Text style={styles.primaryText}>Register</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
          <Text style={styles.link}>Sudah punya akun? Login</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: '#FFF7F2',
    justifyContent: 'center',
    padding: 22,
  },
  card: {
    backgroundColor: '#FFE4E1',
    borderRadius: 28,
    padding: 24,
    borderWidth: 1,
    borderColor: '#E7B7A0',
    shadowColor: '#6B3F2B',
    shadowOpacity: 0.18,
    shadowRadius: 18,
    elevation: 6,
  },
  logo: {
    fontSize: 42,
    textAlign: 'center',
  },
  appTitle: {
    fontSize: 32,
    fontWeight: '900',
    color: '#6B3F2B',
    textAlign: 'center',
    marginTop: 8,
  },
  subtitle: {
    color: '#8B5E3C',
    textAlign: 'center',
    marginBottom: 28,
    marginTop: 8,
  },
  label: {
    color: '#6B3F2B',
    fontWeight: '700',
    marginBottom: 6,
  },
  input: {
    backgroundColor: '#FFF7F2',
    borderWidth: 1,
    borderColor: '#D8A48F',
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 13,
    marginBottom: 14,
    color: '#4A2C2A',
  },
  primaryButton: {
    backgroundColor: '#8B5E3C',
    borderRadius: 18,
    padding: 15,
    marginTop: 8,
  },
  primaryText: {
    color: '#FFF7F2',
    textAlign: 'center',
    fontWeight: '900',
    fontSize: 16,
  },
  link: {
    color: '#A0526D',
    textAlign: 'center',
    fontWeight: '700',
    marginTop: 18,
  },
});