import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';

const DUMMY_EVENTS = [
  { id: '1', name: '30 Min Discovery Call', duration: '30 min', color: '#7C4DFF', type: 'One-on-one' },
  { id: '2', name: 'Product Demo', duration: '45 min', color: '#00B0FF', type: 'One-on-one' },
  { id: '3', name: 'Q&A Webinar', duration: '60 min', color: '#00E676', type: 'Group' },
];

export default function MyEventsScreen() {
  const router = useRouter();
  const { isDark, colors } = useTheme();

  const EventItem = ({ item }: { item: typeof DUMMY_EVENTS[0] }) => (
    <View style={[styles.eventCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <View style={styles.cardHeader}>
        <View style={styles.cardHeaderLeft}>
          <View style={[styles.colorCircle, { backgroundColor: item.color }]} />
          <Text style={[styles.eventTitle, { color: colors.text }]}>{item.name}</Text>
        </View>
        <TouchableOpacity style={styles.moreBtn}>
          <Ionicons name="ellipsis-horizontal" size={20} color={colors.textMuted} />
        </TouchableOpacity>
      </View>
      
      <View style={styles.cardMeta}>
        <View style={styles.metaRow}>
          <Ionicons name="time-outline" size={16} color={colors.textSecondary} />
          <Text style={[styles.metaText, { color: colors.textSecondary }]}>{item.duration}</Text>
        </View>
        <View style={[styles.metaRow, { marginLeft: 16 }]}>
          <Ionicons name="people-outline" size={16} color={colors.textSecondary} />
          <Text style={[styles.metaText, { color: colors.textSecondary }]}>{item.type}</Text>
        </View>
      </View>

      <View style={[styles.divider, { backgroundColor: colors.border }]} />

      <View style={styles.cardActions}>
         <TouchableOpacity style={styles.actionBtn}>
            <Ionicons name="copy-outline" size={16} color={colors.text} />
            <Text style={[styles.actionText, { color: colors.text }]}>Copy Link</Text>
         </TouchableOpacity>
         <TouchableOpacity style={styles.actionBtn}>
            <Ionicons name="share-outline" size={16} color={colors.text} />
            <Text style={[styles.actionText, { color: colors.text }]}>Share</Text>
         </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Ionicons name="chevron-back" size={24} color={colors.text} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: colors.text }]}>My Events</Text>
          <TouchableOpacity style={styles.addBtn} onPress={() => router.push('/create-event-type')}>
            <Ionicons name="add" size={24} color={colors.text} />
          </TouchableOpacity>
        </View>

        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <View style={styles.introBox}>
             <Text style={[styles.introTitle, { color: colors.text }]}>Manage your schedules</Text>
             <Text style={[styles.introSub, { color: colors.textSecondary }]}>View, edit, or share your active event types below.</Text>
          </View>

          {DUMMY_EVENTS.map(event => (
            <EventItem key={event.id} item={event} />
          ))}

          <View style={{ height: 40 }} />
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 12 },
  backBtn: { padding: 8 },
  addBtn: { padding: 8 },
  headerTitle: { fontSize: 18, fontWeight: 'bold' },
  scrollContent: { padding: 24, paddingTop: 10 },
  introBox: { marginBottom: 30 },
  introTitle: { fontSize: 24, fontWeight: 'bold', marginBottom: 6 },
  introSub: { fontSize: 15, lineHeight: 22 },
  eventCard: { padding: 20, borderRadius: 24, borderWidth: 1, marginBottom: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.05, shadowRadius: 10, elevation: 2 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 },
  cardHeaderLeft: { flexDirection: 'row', alignItems: 'center', gap: 12, flex: 1 },
  colorCircle: { width: 14, height: 14, borderRadius: 7 },
  eventTitle: { fontSize: 17, fontWeight: 'bold', flex: 1 },
  moreBtn: { padding: 4 },
  cardMeta: { flexDirection: 'row', marginBottom: 20 },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  metaText: { fontSize: 14, fontWeight: '500' },
  divider: { height: 1, marginBottom: 16 },
  cardActions: { flexDirection: 'row', gap: 20 },
  actionBtn: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  actionText: { fontSize: 14, fontWeight: 'bold' }
});
