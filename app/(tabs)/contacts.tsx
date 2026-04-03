import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../context/ThemeContext';

const CONTACTS = [
  { id: '1', name: 'Alice Johnson', email: 'alice@example.com', lastBooking: '12 Feb 2026' },
  { id: '2', name: 'Bob Smith', email: 'bob@example.com', lastBooking: '15 Jan 2026' },
  { id: '3', name: 'Charlie Davis', email: 'charlie@example.com', lastBooking: '20 Feb 2026' },
  { id: '4', name: 'David Wilson', email: 'david@example.com', lastBooking: '05 Feb 2026' },
  { id: '5', name: 'Eve Brown', email: 'eve@example.com', lastBooking: 'N/A' },
];

export default function ContactsScreen() {
  const { isDark, colors } = useTheme();

  const renderContact = ({ item }: { item: any }) => (
    <TouchableOpacity style={[styles.contactCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <View style={[styles.avatar, { backgroundColor: colors.surface }]}>
        <Text style={[styles.avatarText, { color: colors.text }]}>{item.name.charAt(0)}</Text>
      </View>
      <View style={styles.contactInfo}>
        <Text style={[styles.contactName, { color: colors.text }]}>{item.name}</Text>
        <Text style={[styles.contactEmail, { color: colors.textSecondary }]}>{item.email}</Text>
      </View>
      <TouchableOpacity 
        style={[styles.msgIconBox, { backgroundColor: colors.surface }]}
        onPress={() => console.log('Mail contact')}
      >
        <Ionicons name="mail-outline" size={18} color={colors.text} />
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <View style={styles.container}>
        <View style={styles.headerRow}>
          <Text style={[styles.title, { color: colors.text }]}>Contacts</Text>
          <TouchableOpacity 
            style={[styles.addBtn, { backgroundColor: colors.primary }]}
            onPress={() => console.log('Add contact')}
          >
            <Ionicons name="add" size={24} color={isDark ? '#000' : '#FFF'} />
          </TouchableOpacity>
        </View>

        <FlatList
          data={CONTACTS}
          renderItem={renderContact}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  container: { flex: 1 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 24, paddingVertical: 20 },
  title: { fontSize: 24, fontWeight: 'bold' },
  addBtn: { width: 44, height: 44, borderRadius: 22, justifyContent: 'center', alignItems: 'center' },
  listContent: { paddingHorizontal: 20, paddingBottom: 40 },
  contactCard: { flexDirection: 'row', alignItems: 'center', padding: 16, borderRadius: 16, marginBottom: 12, borderWidth: 1 },
  avatar: { width: 48, height: 48, borderRadius: 24, justifyContent: 'center', alignItems: 'center' },
  avatarText: { fontSize: 18, fontWeight: 'bold' },
  contactInfo: { marginLeft: 16, flex: 1 },
  contactName: { fontSize: 16, fontWeight: '700' },
  contactEmail: { fontSize: 13, marginTop: 2 },
  msgIconBox: { width: 40, height: 40, borderRadius: 20, justifyContent: 'center', alignItems: 'center' }
});
