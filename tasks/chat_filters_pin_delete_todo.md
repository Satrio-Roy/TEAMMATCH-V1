# Todo: Filter Chat, Pin Obrolan, dan Hapus Percakapan

- [ ] 1. Update model `Conversation` di `lib/features/chat/domain/models/conversation.dart`
- [ ] 2. Update `MockSeedData.seedConversations` di `lib/core/data/mock_seed_data.dart`
- [ ] 3. Update `ChatRepository` dan `MockChatRepository` dengan pin, delete, dan markAsRead
- [ ] 4. Update `ChatProvider` dengan sortedConversations, togglePin, deleteConversation, dan markAsRead
- [ ] 5. Implementasikan filter chips (Semua, Grup, Belum Dibaca) & search di `inbox_screen.dart`
- [ ] 6. Implementasikan modal aksi tekan lama (Pin/Unpin & Hapus) di `inbox_screen.dart`
- [ ] 7. Sesuaikan `chat_room_screen.dart` untuk obrolan grup & auto mark as read
- [ ] 8. Buat dan jalankan automated tests di `test/features/chat_filter_pin_delete_test.dart`
- [ ] 9. Jalankan `dart format`, `flutter analyze`, dan full `flutter test` (100% green)
- [ ] 10. Build ulang release APK dan install langsung ke HP via ADB

