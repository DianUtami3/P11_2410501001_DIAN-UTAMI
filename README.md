## Nama: Dian Utami
## NIM : 2410501001

# ToDoList App

ToDoList App adalah aplikasi mobile berbasis React Native dan Expo yang dibuat untuk memenuhi tugas praktikum Firebase pada mata kuliah Pemrograman Mobile Lanjut. Aplikasi ini memiliki dua fitur utama, yaitu To-do List CRUD dan Chat Realtime dengan Typing Indicator.

Aplikasi ini menggunakan Firebase Authentication untuk login/register dan Cloud Firestore sebagai database realtime.

## Fitur Aplikasi

### 1. Authentication

Aplikasi menyediakan fitur autentikasi pengguna menggunakan Firebase Authentication.

Fitur yang tersedia:

- Register akun baru
- Login menggunakan email dan password
- Logout dari aplikasi
- Menyimpan data pengguna ke Firestore

Saat user melakukan register, data pengguna akan disimpan ke collection `users` di Firestore.

### 2. Dashboard

Setelah login, user akan diarahkan ke halaman dashboard. Pada halaman ini terdapat dua menu utama:

- To-do List
- Chat Realtime

Dashboard dibuat dengan tampilan UI berwarna coklat dan pink agar terlihat lebih menarik dan mudah digunakan.

### 3. To-do List CRUD

Fitur To-do List digunakan untuk mengelola daftar tugas pribadi user.

Fitur CRUD yang tersedia:

- Menambahkan tugas baru menggunakan `addDoc`
- Menampilkan daftar tugas secara realtime menggunakan `onSnapshot`
- Menandai tugas selesai atau belum selesai menggunakan `updateDoc`
- Menghapus tugas menggunakan `deleteDoc`

Data tugas disimpan pada subcollection:

users/{userId}/tasks

## Link YouTube/GDrive: 
- YouTube: https://youtube.com/shorts/w8RJI92TjZ4?si=2VoSYvr_iXai3Feo
- GDrive: https://drive.google.com/file/d/1EbMEoEEQ-MaQT4VClpPLR2hbFgVRr4gg/view?usp=drivesdk
