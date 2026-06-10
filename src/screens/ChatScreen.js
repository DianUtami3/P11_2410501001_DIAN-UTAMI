// src/screens/ChatScreen.js

import React, { useEffect, useRef, useState } from 'react';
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
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
} from 'firebase/firestore';
import { auth, db } from '../firebase/config';

export default function ChatScreen() {
  const [messages, setMessages] = useState([]);
  const [typingUsers, setTypingUsers] = useState([]);
  const [inputText, setInputText] = useState('');

  const flatListRef = useRef(null);
  const typingTimeoutRef = useRef(null);

  const currentUser = auth.currentUser;
  const currentUserName = currentUser?.displayName || currentUser?.email || 'User';

  useEffect(() => {
    const messagesRef = collection(db, 'messages');
    const q = query(messagesRef, orderBy('createdAt', 'asc'));

    const unsubscribe = onSnapshot(
      q,
      snapshot => {
        const data = snapshot.docs.map(document => ({
          id: document.id,
          ...document.data(),
        }));

        setMessages(data);

        setTimeout(() => {
          flatListRef.current?.scrollToEnd({ animated: true });
        }, 100);
      },
      error => {
        Alert.alert('Error mengambil pesan', error.message);
      }
    );

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const typingRef = collection(db, 'typing');

    const unsubscribe = onSnapshot(
      typingRef,
      snapshot => {
        const data = snapshot.docs
          .map(document => ({
            id: document.id,
            ...document.data(),
          }))
          .filter(item => item.isTyping && item.uid !== currentUser?.uid);

        setTypingUsers(data);
      },
      error => {
        console.log('Typing listener error:', error.message);
      }
    );

    return () => unsubscribe();
  }, [currentUser]);

  const formatTime = timestamp => {
    if (!timestamp?.toDate) return '';

    const date = timestamp.toDate();
    const hour = String(date.getHours()).padStart(2, '0');
    const minute = String(date.getMinutes()).padStart(2, '0');

    return `${hour}:${minute}`;
  };

  const updateTypingStatus = async status => {
    if (!currentUser) return;

    try {
      await setDoc(
        doc(db, 'typing', currentUser.uid),
        {
          uid: currentUser.uid,
          name: currentUserName,
          isTyping: status,
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      );
    } catch (error) {
      console.log('Typing update error:', error.message);
    }
  };

  const handleChangeText = text => {
    setInputText(text);

    updateTypingStatus(text.length > 0);

    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }

    typingTimeoutRef.current = setTimeout(() => {
      updateTypingStatus(false);
    }, 1200);
  };

  const sendMessage = async () => {
    if (!inputText.trim()) return;

    if (!currentUser) {
      Alert.alert('Error', 'User belum login.');
      return;
    }

    const text = inputText.trim();
    setInputText('');
    updateTypingStatus(false);

    try {
      await addDoc(collection(db, 'messages'), {
        text,
        senderId: currentUser.uid,
        senderName: currentUserName,
        senderEmail: currentUser.email,
        receiver: 'Semua anggota room',
        createdAt: serverTimestamp(),
      });
    } catch (error) {
      Alert.alert('Gagal kirim pesan', error.message);
    }
  };

  const renderMessage = ({ item }) => {
    const isMine = item.senderId === currentUser?.uid;
    const time = formatTime(item.createdAt);

    return (
      <View
        style={[
          styles.messageWrapper,
          isMine ? styles.myMessageWrapper : styles.otherMessageWrapper,
        ]}
      >
        <View style={[styles.bubble, isMine ? styles.myBubble : styles.otherBubble]}>
          <Text style={[styles.senderLabel, isMine ? styles.mySender : styles.otherSender]}>
            {isMine ? 'Kamu' : `Diterima dari: ${item.senderName || item.senderEmail}`}
          </Text>

          <Text style={[styles.messageText, isMine ? styles.myMessageText : styles.otherMessageText]}>
            {item.text}
          </Text>

          <View style={styles.messageFooter}>
            <Text style={[styles.receiverText, isMine ? styles.myFooterText : styles.otherFooterText]}>
              {isMine ? `Dikirim ke: ${item.receiver}` : 'Pesan masuk'}
            </Text>

            <Text style={[styles.timeText, isMine ? styles.myFooterText : styles.otherFooterText]}>
              {time}
            </Text>
          </View>
        </View>
      </View>
    );
  };

  const typingText =
    typingUsers.length > 0
      ? `${typingUsers.map(user => user.name).join(', ')} sedang mengetik...`
      : '';

  return (
    <KeyboardAvoidingView
      style={styles.page}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={90}
    >
      <View style={styles.chatInfoCard}>
        <Text style={styles.chatTitle}>Room Chat Publik</Text>
        <Text style={styles.chatDesc}>
          Kamu mengirim pesan sebagai: {currentUserName}
        </Text>
        <Text style={styles.chatDesc}>
          Tujuan pesan: Semua anggota room
        </Text>
      </View>

      <FlatList
        ref={flatListRef}
        data={messages}
        keyExtractor={item => item.id}
        renderItem={renderMessage}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            Belum ada pesan. Kirim pesan pertama kamu.
          </Text>
        }
      />

      {typingText ? (
        <View style={styles.typingBox}>
          <Text style={styles.typingText}>{typingText}</Text>
        </View>
      ) : null}

      <View style={styles.inputPanel}>
        <Text style={styles.inputHint}>
          Kirim ke: Semua anggota room
        </Text>

        <View style={styles.inputRow}>
          <TextInput
            style={styles.input}
            placeholder="Tulis pesan..."
            placeholderTextColor="#B08978"
            value={inputText}
            onChangeText={handleChangeText}
            onSubmitEditing={sendMessage}
            returnKeyType="send"
          />

          <TouchableOpacity style={styles.sendButton} onPress={sendMessage}>
            <Text style={styles.sendText}>Kirim</Text>
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: '#FFF7F2',
  },
  chatInfoCard: {
    margin: 14,
    backgroundColor: '#8B5E3C',
    borderRadius: 24,
    padding: 16,
  },
  chatTitle: {
    color: '#FFF7F2',
    fontSize: 22,
    fontWeight: '900',
  },
  chatDesc: {
    color: '#FFD6D6',
    marginTop: 4,
  },
  listContent: {
    paddingHorizontal: 14,
    paddingBottom: 20,
  },
  emptyText: {
    textAlign: 'center',
    color: '#8B5E3C',
    marginTop: 40,
  },
  messageWrapper: {
    marginVertical: 6,
  },
  myMessageWrapper: {
    alignItems: 'flex-end',
  },
  otherMessageWrapper: {
    alignItems: 'flex-start',
  },
  bubble: {
    maxWidth: '84%',
    borderRadius: 22,
    padding: 13,
    borderWidth: 1,
  },
  myBubble: {
    backgroundColor: '#A0526D',
    borderColor: '#A0526D',
    borderBottomRightRadius: 6,
  },
  otherBubble: {
    backgroundColor: '#FFE4E1',
    borderColor: '#E7B7A0',
    borderBottomLeftRadius: 6,
  },
  senderLabel: {
    fontSize: 12,
    fontWeight: '900',
    marginBottom: 6,
  },
  mySender: {
    color: '#FFF7F2',
  },
  otherSender: {
    color: '#6B3F2B',
  },
  messageText: {
    fontSize: 16,
    lineHeight: 22,
  },
  myMessageText: {
    color: '#FFF7F2',
  },
  otherMessageText: {
    color: '#2F1B17',
  },
  messageFooter: {
    marginTop: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
  receiverText: {
    fontSize: 10,
  },
  timeText: {
    fontSize: 10,
  },
  myFooterText: {
    color: '#FDECEC',
    opacity: 0.9,
  },
  otherFooterText: {
    color: '#8B5E3C',
    opacity: 0.9,
  },
  typingBox: {
    paddingHorizontal: 18,
    paddingBottom: 6,
  },
  typingText: {
    color: '#8B5E3C',
    fontStyle: 'italic',
    fontWeight: '600',
  },
  inputPanel: {
    backgroundColor: '#FFE4E1',
    borderTopWidth: 1,
    borderTopColor: '#E7B7A0',
    padding: 10,
  },
  inputHint: {
    color: '#8B5E3C',
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 8,
    marginLeft: 6,
  },
  inputRow: {
    flexDirection: 'row',
  },
  input: {
    flex: 1,
    backgroundColor: '#FFF7F2',
    borderWidth: 1,
    borderColor: '#D8A48F',
    borderRadius: 22,
    paddingHorizontal: 14,
    paddingVertical: 10,
    color: '#4A2C2A',
    marginRight: 8,
  },
  sendButton: {
    backgroundColor: '#8B5E3C',
    paddingHorizontal: 18,
    justifyContent: 'center',
    borderRadius: 22,
  },
  sendText: {
    color: '#FFF7F2',
    fontWeight: '900',
  },
});