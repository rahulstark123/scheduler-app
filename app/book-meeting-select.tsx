import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';

const DUMMY_EVENTS = [
  { id: '1', name: '30 Min Discovery Call', duration: '30 min', color: '#7C4DFF', type: 'One-on-one' },
  { id: '2', name: 'Product Demo', duration: '45 min', color: '#00B0FF', type: 'One-on-one' },
  { id: '3', name: 'Q&A Webinar', duration: '60 min', color: '#00E676', type: 'Group' },
];

export default function BookMeetingSelectScreen() {
  const router = useRouter();
  const { isDark, colors } = useTheme();

  const renderEventItem = ({ item }: { item: typeof DUMMY_EVENTS[0] }) => (
    <TouchableOpacity 
      style={[styles.eventCard, { backgroundColor: colors.card, borderColor: colors.border }]}
      onPress={() => Alert.alert("Booking", `You selected ${item.name}`)}
      activeOpacity={0.7}
    >
      <View style={styles.cardLeft}>
        <View style={[styles.colorIndicator, { backgroundColor: item.color }]} />
        <View>
          <Text style={[styles.eventName, { color: colors.text }]}>{item.name}</Text>
          <View style={styles.eventMeta}>
            <Ionicons name="time-outline" size={14} color={colors.textSecondary} />
            <Text style={[styles.metaText, { color: colors.textSecondary }]}>{item.duration}</Text>
            <View style={[styles.dot, { backgroundColor: colors.border }]} />
            <Text style={[styles.metaText, { color: colors.textSecondary }]}>{item.type}</Text>
          </View>
        </View>
      </View>
      <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Ionicons name="close" size={26} color={colors.text} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: colors.text }]}>Book a Meeting</Text>
          <View style={{ width: 40 }} />
        </View>

        <View style={styles.content}>
           <Text style={[styles.sectionTitle, { color: colors.text }]}>Select an Event Type</Text>
           <Text style={[styles.sectionSub, { color: colors.textSecondary }]}>Choose which event you want to schedule.</Text>

           <FlatList 
             data={DUMMY_EVENTS}
             renderItem={renderEventItem}
             keyExtractor={item => item.id}
             contentContainerStyle={styles.listContent}
             showsVerticalScrollIndicator={false}
             ListEmptyComponent={
               <View style={styles.emptyState}>
                 <Ionicons name="calendar-outline" size={48} color={colors.textMuted} />
                 <Text style={[styles.emptyText, { color: colors.textSecondary }]}>No event types created yet.</Text>
               </View>
             }
           />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 12 },
  backBtn: { padding: 4 },
  headerTitle: { fontSize: 18, fontWeight: 'bold' },
  content: { flex: 1, paddingHorizontal: 24, paddingTop: 20 },
  sectionTitle: { fontSize: 24, fontWeight: 'bold', marginBottom: 6 },
  sectionSub: { fontSize: 15, marginBottom: 30 },
  listContent: { paddingBottom: 40 },
  eventCard: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 20, borderRadius: 24, borderWidth: 1, marginBottom: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.05, shadowRadius: 10, elevation: 2 },
  cardLeft: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  colorIndicator: { width: 12, height: 44, borderRadius: 6 },
  eventName: { fontSize: 17, fontWeight: 'bold' },
  eventMeta: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 4 },
  metaText: { fontSize: 13, fontWeight: '500' },
  dot: { width: 3, height: 3, borderRadius: 1.5, marginHorizontal: 2 },
  emptyState: { flex: 1, justifyContent: 'center', alignItems: 'center', marginTop: 100 },
  emptyText: { fontSize: 15, marginTop: 12, fontWeight: '500' }
});
