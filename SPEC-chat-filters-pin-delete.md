# Spesifikasi Teknis: Filter Chat, Pin Obrolan, dan Hapus Percakapan

## 1. Ringkasan Kebutuhan
Berdasarkan arahan pengguna:
1. **Filter Percakapan di Halaman Chat (`InboxScreen`):**
   - Menambahkan filter chip horizontal di bawah Search Bar:
     - **Semua**: Menampilkan seluruh percakapan privat dan grup.
     - **Grup**: Khusus percakapan tim proyek PJBL.
     - **Belum Dibaca**: Menampilkan percakapan dengan pesan baru yang belum dibuka (`unreadCount > 0`).
   - Sesuai instruksi pengguna, filter "Favorit" ditiadakan.
2. **Aksi Pin (Sematkan Obrolan):**
   - Saat item percakapan ditekan lama (*long-press*) atau melalui menu opsi cepat, pengguna dapat memilih **Sematkan Obrolan (Pin)** / **Lepas Sematan (Unpin)**.
   - Percakapan yang disematkan (`isPinned == true`) akan:
     - Menampilkan indikator ikon pin 📌 di kartu percakapan.
     - Selalu diprioritaskan berada di posisi teratas daftar percakapan (*float to top*).
3. **Aksi Hapus Percakapan:**
   - Melalui menu *long-press* atau menu opsi, pengguna dapat memilih **Hapus Percakapan**.
   - Muncul dialog konfirmasi (*ConfirmDialog*) untuk mencegah penghapusan yang tidak disengaja.
   - Jika dikonfirmasi, percakapan dihapus dari daftar dan notifikasi konfirmasi dimunculkan melalui SnackBar.
4. **Dukungan Percakapan Grup Tim PJBL:**
   - Model `Conversation` mendukung obrolan grup dengan atribut `isGroup`, `groupName`, `groupAvatar`, `isPinned`, dan `unreadCount`.
   - Data benih (*seed data*) menyertakan percakapan grup proyek (misal: "Tim - Sistem Cerdas Pemilahan Sampah").
   - Halaman `ChatRoomScreen` mendukung obrolan grup dengan menampilkan nama grup dan anggota tim di AppBar.

---

## 2. Rincian Teknis & Arsitektur

### A. Model `Conversation` (`team_match_mobile/lib/features/chat/domain/models/conversation.dart`)
- Tambahkan field:
  - `final bool isGroup;` (default `false`)
  - `final String? groupName;`
  - `final String? groupAvatar;`
  - `final bool isPinned;` (default `false`)
  - `final int unreadCount;` (default `0`)
- Sesuaikan validasi `assert(isGroup || participantIds.length == 2)`.
- Perbarui `toJson`, `fromJson`, dan `copyWith`.

### B. Repository & Provider Chat (`chat_provider.dart` & `mock_chat_repository.dart`)
- Tambahkan metode di `ChatRepository` & `MockChatRepository`:
  - `Future<void> togglePinConversation(String conversationId)`
  - `Future<void> deleteConversation(String conversationId)`
  - `Future<void> markConversationAsRead(String conversationId)`
- Tambahkan di `ChatProvider`:
  - `Future<void> togglePin(String conversationId)`
  - `Future<void> deleteConversation(String conversationId)`
  - `Future<void> markAsRead(String conversationId)`
  - Getter `List<Conversation> get sortedConversations` yang mengurutkan:
    1. Percakapan `isPinned == true` selalu paling atas.
    2. Diurutkan berdasarkan `updatedAt` terbaru.

### C. Antarmuka Pengguna `InboxScreen` (`inbox_screen.dart`)
- **Bilah Pencarian (Search Bar):** Input pencarian untuk memfilter percakapan berdasarkan nama kontak atau nama grup.
- **Filter Chips Horizontal:**
  - `Semua` | `Grup` | `Belum Dibaca` (dengan badge angka jika ada pesan belum dibaca).
  - Tampilan chip aktif: Biru solid (`AppColors.primary` #2563EB, teks putih).
  - Tampilan chip tidak aktif: Biru muda lembut (`AppColors.primaryPale` #EFF6FF, border #BFDBFE, teks #1D4ED8).
- **Interaksi Item Obrolan:**
  - `onLongPress`: Menampilkan modal lembar bawah (*action bottom sheet*) berisi opsi:
    1. **Sematkan Obrolan / Lepas Sematan** (Ikon `push_pin_rounded`).
    2. **Hapus Percakapan** (Warna merah, ikon `delete_outline_rounded`).
  - Ikon Pin visual: Menampilkan ikon pin kecil di sisi kanan atas kartu chat untuk percakapan yang di-pin.
  - Badge Unread: Menampilkan badge angka bulat biru/merah jika percakapan belum dibaca.

### D. Halaman Obrolan `ChatRoomScreen` (`chat_room_screen.dart`)
- Jika percakapan adalah grup, AppBar menampilkan `groupName` dan subjudul status anggota tim (misal: "3 Anggota Tim Proyek").
- Saat ruang obrolan dibuka, tandai percakapan sebagai sudah dibaca (`unreadCount = 0`).

---

## 3. Rencana Pengujian
- Unit & Widget Test di `test/features/chat_filter_pin_delete_test.dart`:
  1. Uji pemfilteran percakapan: `Semua`, `Grup`, dan `Belum Dibaca`.
  2. Uji aksi pin & unpin: percakapan yang di-pin berada di urutan teratas.
  3. Uji aksi hapus: percakapan terhapus dari daftar setelah konfirmasi.
  4. Uji tampilan visual filter pills dan ikon pin.
- Jalankan full `flutter test` (122+ test lulus).
- Jalankan `flutter analyze` & `dart format` (0 issue).
- Kompilasi APK rilis baru dan langsung pasang ke perangkat via ADB.

