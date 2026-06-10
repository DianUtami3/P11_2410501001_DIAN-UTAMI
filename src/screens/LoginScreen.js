// src/screens/LoginScreen.js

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
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebase/config';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert('Peringatan', 'Email dan password wajib diisi.');
      return;
    }

    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
    } catch (error) {
      Alert.alert('Login gagal', error.message);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.page}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.card}>
        <Text style={styles.logo}>☕🌸</Text>
        <Text style={styles.appTitle}>To Do List</Text>
        <Text style={styles.subtitle}>Masuk untuk mengatur tugas dan chat realtime</Text>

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
          placeholder="Masukkan password"
          placeholderTextColor="#B08978"
          style={styles.input}
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <TouchableOpacity style={styles.primaryButton} onPress={handleLogin}>
          <Text style={styles.primaryText}>Login</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate('Register')}>
          <Text style={styles.link}>Belum punya akun? Register</Text>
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
    fontSize: 34,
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