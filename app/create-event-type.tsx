import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';

export default function CreateEventTypeScreen() {
  const router = useRouter();
  const { isDark, colors } = useTheme();

  const EventCard = ({ title, subtitle, description, icon }: any) => (
    <TouchableOpacity 
      style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}
      activeOpacity={0.7}
      onPress={() => router.push({
        pathname: '/configure-event-type',
        params: { type: title }
      })}
    >
      <View style={styles.cardHeader}>
        <View style={[styles.titleIconRow, { gap: 8 }]}>
           <MaterialCommunityIcons name={icon} size={22} color={colors.text} />
           <Text style={[styles.cardTitle, { color: colors.text }]}>{title}</Text>
        </View>
        <Ionicons name="add-circle-outline" size={24} color={colors.text} />
      </View>
      
      <View style={[styles.pillContainer, { backgroundColor: colors.surface }]}>
         <Ionicons name="people-outline" size={14} color={colors.textSecondary} />
         <Text style={[styles.cardSubtitle, { color: colors.textSecondary }]}>{subtitle}</Text>
      </View>

      <Text style={[styles.cardDescription, { color: colors.textMuted }]}>{description}</Text>
      
      <View style={[styles.divider, { backgroundColor: colors.border, marginTop: 16, marginBottom: 16 }]} />
      
      <View style={styles.setupAction}>
         <Text style={[styles.setupText, { color: colors.text }]}>Start Setup</Text>
         <Ionicons name="chevron-forward" size={16} color={colors.text} />
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <View style={styles.container}>
        {/* Header */}
        <View style={[styles.header, { borderBottomColor: colors.border }]}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Ionicons name="close" size={26} color={colors.text} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: colors.text }]}>New Event Type</Text>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <View style={styles.introSection}>
             <Text style={[styles.introTitle, { color: colors.text }]}>What event are you creating?</Text>
             <Text style={[styles.introSub, { color: colors.textSecondary }]}>Choose a template to get started with your scheduling flow.</Text>
          </View>

          <EventCard 
            title="One-on-one"
            icon="account-outline"
            subtitle="1 host → 1 invitee"
            description="Perfect for coffee chats, interviews, or private consultations."
          />
          
          <EventCard 
            title="Group"
            icon="account-group-outline"
            subtitle="1 host → Multiple invitees"
            description="Best for webinars, online classes, and team workshops."
          />

          <View style={[styles.customBox, { backgroundColor: isDark ? '#111' : '#F9F9F9', borderColor: colors.border }]}>
             <View style={styles.customBoxContent}>
                <Ionicons name="sparkles-outline" size={20} color={colors.text} />
                <View style={{ flex: 1 }}>
                   <Text style={[styles.customTitle, { color: colors.text }]}>Custom Event Flow</Text>
                   <Text style={[styles.customSub, { color: colors.textSecondary }]}>Need something unique? Create a blank event from scratch.</Text>
                </View>
             </View>
          </View>
          
          <View style={{ height: 40 }} />
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 12, borderBottomWidth: 0 },
  backBtn: { padding: 8 },
  headerTitle: { fontSize: 18, fontWeight: 'bold' },
  scrollContent: { padding: 20 },
  introSection: { marginBottom: 30 },
  introTitle: { fontSize: 24, fontWeight: 'bold', marginBottom: 8 },
  introSub: { fontSize: 15, lineHeight: 22 },
  card: { padding: 20, borderRadius: 24, marginBottom: 20, borderWidth: 1, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.05, shadowRadius: 10, elevation: 2 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  titleIconRow: { flexDirection: 'row', alignItems: 'center' },
  cardTitle: { fontSize: 19, fontWeight: 'bold' },
  pillContainer: { alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8, marginBottom: 12 },
  cardSubtitle: { fontSize: 13, fontWeight: 'bold' },
  cardDescription: { fontSize: 14, lineHeight: 20 },
  divider: { height: 1 },
  setupAction: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  setupText: { fontSize: 15, fontWeight: 'bold' },
  customBox: { marginTop: 10, padding: 20, borderRadius: 20, borderWidth: 1, borderStyle: 'dashed' },
  customBoxContent: { flexDirection: 'row', gap: 16, alignItems: 'center' },
  customTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 2 },
  customSub: { fontSize: 13, lineHeight: 18 }
});
