import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useTheme } from '../../context/ThemeContext';

const BOOKINGS = [
  { id: '1', name: 'Alice Johnson', time: '10:00 AM', date: 'Today', status: 'Confirmed' },
  { id: '2', name: 'Bob Smith', time: '02:30 PM', date: 'Today', status: 'Confirmed' },
  { id: '3', name: 'Charlie Davis', time: '04:15 PM', date: 'Today', status: 'Pending' },
  { id: '4', name: 'David Wilson', time: '09:00 AM', date: 'Tomorrow', status: 'Confirmed' },
  { id: '5', name: 'Eve Brown', time: '11:30 AM', date: 'Tomorrow', status: 'Confirmed' },
];

export default function BookingsScreen() {
  const router = useRouter();
  const { isDark, colors } = useTheme();

  const renderBooking = ({ item }: { item: any }) => (
    <TouchableOpacity 
      style={[styles.bookingCard, { backgroundColor: colors.card, borderColor: colors.border }]}
      onPress={() => router.push({
        pathname: '/booking-detail',
        params: { clientName: item.name, date: item.date === 'Today' ? '12 Feb 2026' : '13 Feb 2026', time: item.time }
      })}
    >
      <View style={styles.bookingLeft}>
        <View style={[styles.avatar, { backgroundColor: colors.surface }]}>
          <Text style={[styles.avatarText, { color: colors.text }]}>{item.name.charAt(0)}</Text>
        </View>
        <View style={styles.bookingInfo}>
          <Text style={[styles.clientName, { color: colors.text }]}>{item.name}</Text>
          <Text style={[styles.bookingTime, { color: colors.textSecondary }]}>{item.date} • {item.time}</Text>
        </View>
      </View>
      <View style={[
        styles.statusTag, 
        { backgroundColor: item.status === 'Confirmed' ? (isDark ? '#1A2E1C' : '#E8F5E9') : (isDark ? '#2E2214' : '#FFF3E0') }
      ]}>
        <Text style={[
          styles.statusText, 
          { color: item.status === 'Confirmed' ? (isDark ? '#4ADE80' : '#2E7D32') : (isDark ? '#FB923C' : '#EF6C00') }
        ]}>{item.status}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={[styles.title, { color: colors.text }]}>Bookings</Text>
        </View>
        
        <FlatList
          data={BOOKINGS}
          renderItem={renderBooking}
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
  header: { paddingHorizontal: 24, paddingVertical: 20 },
  title: { fontSize: 24, fontWeight: 'bold' },
  listContent: { paddingHorizontal: 20, paddingBottom: 40 },
  bookingCard: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, borderRadius: 16, marginBottom: 12, borderWidth: 1 },
  bookingLeft: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  avatar: { width: 44, height: 44, borderRadius: 22, justifyContent: 'center', alignItems: 'center' },
  avatarText: { fontSize: 16, fontWeight: 'bold' },
  bookingInfo: { marginLeft: 12 },
  clientName: { fontSize: 16, fontWeight: '700' },
  bookingTime: { fontSize: 13, marginTop: 2 },
  statusTag: { paddingVertical: 4, paddingHorizontal: 10, borderRadius: 12 },
  statusText: { fontSize: 11, fontWeight: 'bold', textTransform: 'uppercase' }
});
