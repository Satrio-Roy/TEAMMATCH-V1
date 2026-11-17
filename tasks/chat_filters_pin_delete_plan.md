# Plan: Filter Chat, Pin Obrolan, dan Hapus Percakapan

## Langkah Implementasi Terurut
1. **Model & Mock Data:**
   - Perbarui `Conversation` di `lib/features/chat/domain/models/conversation.dart` dengan atribut `isGroup`, `groupName`, `groupAvatar`, `isPinned`, `unreadCount`.
   - Perbarui `MockSeedData.seedConversations` di `lib/core/data/mock_seed_data.dart` dengan menyertakan obrolan grup tim PJBL.
2. **Repository & Provider:**
   - Tambahkan method `deleteConversation`, `togglePinConversation`, dan `markConversationAsRead` pada `ChatRepository` dan `MockChatRepository`.
   - Perbarui `ChatProvider` di `lib/features/chat/presentation/providers/chat_provider.dart` dengan logika pin, delete, unread count, dan sorted conversations.
3. **UI Inbox Chat:**
   - Di `lib/features/chat/presentation/screens/inbox_screen.dart`:
     - Tambahkan bilah pencarian nama/grup.
     - Tambahkan horizontal filter chips: `Semua`, `Grup`, `Belum Dibaca`.
     - Tambahkan handler `onLongPress` pada kartu obrolan untuk memunculkan Action Bottom Sheet (Pin/Unpin & Hapus).
     - Tambahkan badge Pin dan badge Unread pada kartu obrolan.
4. **UI Chat Room:**
   - Di `lib/features/chat/presentation/screens/chat_room_screen.dart`:
     - Tampilkan nama grup dan anggota tim di AppBar jika percakapan berupa grup.
     - Panggil `markAsRead` saat masuk ke percakapan.
5. **Pengujian & Verifikasi:**
   - Tulis unit & widget test di `test/features/chat_filter_pin_delete_test.dart`.
   - Jalankan `dart format`, `flutter analyze`, dan full `flutter test`.
6. **Kompilasi & Pemasangan:**
   - Kompilasi APK rilis dan pasang langsung ke HP via ADB.

