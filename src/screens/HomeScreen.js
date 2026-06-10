// src/screens/HomeScreen.js

import React from 'react';
import {
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { signOut } from 'firebase/auth';
import { auth } from '../firebase/config';

export default function HomeScreen({ navigation }) {
  const currentUser = auth.currentUser;
  const name = currentUser?.displayName || currentUser?.email || 'User';
  const avatar = 'https://i.pravatar.cc/150?u=' + currentUser?.uid;

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      Alert.alert('Logout gagal', error.message);
    }
  };

  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.content}>
      <View style={styles.heroCard}>
        <View style={styles.heroText}>
          <Text style={styles.greeting}>Selamat datang,</Text>
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.desc}>
            Pilih fitur yang ingin kamu gunakan hari ini.
          </Text>
        </View>

        <Image source={{ uri: avatar }} style={styles.avatar} />
      </View>

      <Text style={styles.sectionTitle}>Menu Utama</Text>

      <TouchableOpacity
        style={styles.featureCard}
        onPress={() => navigation.navigate('TaskList')}
      >
        <View style={styles.iconBox}>
          <Text style={styles.icon}>📝</Text>
        </View>

        <View style={styles.featureText}>
          <Text style={styles.featureTitle}>To-do List</Text>
          <Text style={styles.featureDesc}>
            Tambah, tandai selesai, dan hapus tugas.
          </Text>
        </View>

        <Text style={styles.arrow}>›</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.featureCardPink}
        onPress={() => navigation.navigate('Chat')}
      >
        <View style={styles.iconBoxPink}>
          <Text style={styles.icon}>💬</Text>
        </View>

        <View style={styles.featureText}>
          <Text style={styles.featureTitle}>Chat Realtime</Text>
          <Text style={styles.featureDesc}>
            Kirim dan terima pesan secara langsung.
          </Text>
        </View>

        <Text style={styles.arrow}>›</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: '#FFF7F2',
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  heroCard: {
    backgroundColor: '#8B5E3C',
    borderRadius: 30,
    padding: 22,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  heroText: {
    flex: 1,
    marginRight: 12,
  },
  greeting: {
    color: '#FFE4E1',
    fontSize: 17,
  },
  name: {
    color: '#FFF7F2',
    fontSize: 26,
    fontWeight: '900',
    marginVertical: 6,
  },
  desc: {
    color: '#FFD6D6',
    lineHeight: 20,
  },
  avatar: {
    width: 76,
    height: 76,
    borderRadius: 38,
    borderWidth: 3,
    borderColor: '#FFD6D6',
  },
  sectionTitle: {
    fontSize: 21,
    fontWeight: '900',
    color: '#6B3F2B',
    marginTop: 28,
    marginBottom: 14,
  },
  featureCard: {
    backgroundColor: '#F7D9C4',
    borderRadius: 24,
    padding: 18,
    marginBottom: 14,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#D8A48F',
  },
  featureCardPink: {
    backgroundColor: '#FFE4E1',
    borderRadius: 24,
    padding: 18,
    marginBottom: 14,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E7B7A0',
  },
  iconBox: {
    width: 54,
    height: 54,
    borderRadius: 18,
    backgroundColor: '#8B5E3C',
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconBoxPink: {
    width: 54,
    height: 54,
    borderRadius: 18,
    backgroundColor: '#A0526D',
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon: {
    fontSize: 26,
  },
  featureText: {
    flex: 1,
    marginLeft: 14,
  },
  featureTitle: {
    color: '#4A2C2A',
    fontWeight: '900',
    fontSize: 17,
  },
  featureDesc: {
    color: '#8B5E3C',
    marginTop: 4,
    lineHeight: 19,
  },
  arrow: {
    color: '#6B3F2B',
    fontSize: 34,
    fontWeight: '300',
  },
  logoutButton: {
    backgroundColor: '#4A2C2A',
    borderRadius: 18,
    padding: 15,
    marginTop: 12,
  },
  logoutText: {
    color: '#FFF7F2',
    textAlign: 'center',
    fontWeight: '900',
  },
});