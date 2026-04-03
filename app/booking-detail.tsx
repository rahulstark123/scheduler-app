import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';

export default function BookingDetailScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const { isDark, colors } = useTheme();

  // Extract params or use defaults for the preview
  const clientName = (Array.isArray(params.clientName) ? params.clientName[0] : params.clientName) || "Alice Johnson";
  const date = params.date || "12 Feb 2026";
  const time = params.time || "3:00 PM – 3:30 PM";
  const purpose = params.purpose || "Discussion about the upcoming project and timeline expectations.";

  const handleComplete = () => {
    Alert.alert("Success", "Booking marked as completed!");
    router.back();
  };

  const handleCancel = () => {
    Alert.alert(
      "Cancel Booking",
      "Are you sure you want to cancel this booking?",
      [
        { text: "No", style: "cancel" },
        { text: "Yes, Cancel", onPress: () => router.back(), style: "destructive" }
      ]
    );
  };

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <View style={styles.container}>
        {/* Header */}
        <View style={[styles.header, { borderBottomColor: colors.border }]}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Ionicons name="arrow-back" size={24} color={colors.text} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: colors.text }]}>Booking Details</Text>
          <TouchableOpacity style={styles.menuBtn}>
            <Ionicons name="ellipsis-horizontal" size={24} color={colors.text} />
          </TouchableOpacity>
        </View>

        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          {/* Client Info Card */}
          <View style={[styles.clientCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
             <View style={[styles.avatar, { backgroundColor: colors.primary }]}>
                <Text style={[styles.avatarText, { color: isDark ? '#000' : '#FFF' }]}>{clientName.charAt(0)}</Text>
             </View>
             <View style={styles.clientInfo}>
                <Text style={[styles.clientName, { color: colors.text }]}>{clientName}</Text>
                <Text style={[styles.subtitle, { color: colors.textSecondary }]}>Scheduled Meeting</Text>
             </View>
          </View>

          {/* Date & Time Section */}
          <View style={styles.section}>
             <View style={styles.detailRow}>
                <Ionicons name="calendar-outline" size={20} color={colors.accent} />
                <Text style={[styles.detailText, { color: colors.text }]}>{date}</Text>
             </View>
             <View style={[styles.detailRow, { marginTop: 12 }]}>
                <Ionicons name="time-outline" size={20} color={colors.accent} />
                <Text style={[styles.detailText, { color: colors.text }]}>{time}</Text>
             </View>
          </View>

          {/* Purpose Section */}
          <View style={styles.section}>
             <Text style={[styles.sectionTitle, { color: colors.textMuted }]}>Purpose</Text>
             <Text style={[styles.purposeText, { color: colors.textSecondary }]}>
                {purpose || "No details provided"}
             </Text>
          </View>

          {/* Status Badge */}
          <View style={styles.section}>
             <View style={[styles.statusBadge, { backgroundColor: isDark ? '#1A2E1C' : '#E8F5E9' }]}>
                <Ionicons name="checkmark-circle" size={16} color={isDark ? '#4ADE80' : '#2E7D32'} />
                <Text style={[styles.statusText, { color: isDark ? '#4ADE80' : '#2E7D32' }]}>Confirmed</Text>
             </View>
          </View>
        </ScrollView>

        {/* Action Buttons */}
        <View style={styles.footer}>
           <TouchableOpacity style={[styles.completeBtn, { backgroundColor: colors.primary }]} onPress={handleComplete}>
              <Text style={[styles.completeBtnText, { color: isDark ? '#000' : '#FFF' }]}>Mark as Completed</Text>
           </TouchableOpacity>
           <TouchableOpacity style={[styles.cancelBtn, { borderColor: colors.danger }]} onPress={handleCancel}>
              <Text style={[styles.cancelBtnText, { color: colors.danger }]}>Cancel Booking</Text>
           </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  container: { flex: 1 },
  header: { paddingHorizontal: 16, paddingVertical: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  backBtn: { padding: 8 },
  headerTitle: { fontSize: 18, fontWeight: 'bold' },
  menuBtn: { padding: 8 },
  scrollContent: { paddingHorizontal: 24, paddingTop: 16, paddingBottom: 40 },
  clientCard: { borderRadius: 16, padding: 20, flexDirection: 'row', alignItems: 'center', marginBottom: 32, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.05, shadowRadius: 10, elevation: 4, borderWidth: 1 },
  avatar: { width: 60, height: 60, borderRadius: 30, justifyContent: 'center', alignItems: 'center' },
  avatarText: { fontSize: 24, fontWeight: 'bold' },
  clientInfo: { marginLeft: 16 },
  clientName: { fontSize: 22, fontWeight: 'bold' },
  subtitle: { fontSize: 14, marginTop: 2 },
  section: { marginBottom: 32 },
  detailRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  detailText: { fontSize: 16, fontWeight: '500' },
  sectionTitle: { fontSize: 14, fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 12 },
  purposeText: { fontSize: 16, lineHeight: 24 },
  statusBadge: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8, flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start', gap: 6 },
  statusText: { fontSize: 14, fontWeight: 'bold' },
  footer: { paddingHorizontal: 24, paddingBottom: 24, gap: 16 },
  completeBtn: { height: 56, borderRadius: 28, justifyContent: 'center', alignItems: 'center' },
  completeBtnText: { fontSize: 16, fontWeight: 'bold' },
  cancelBtn: { backgroundColor: 'transparent', height: 56, borderRadius: 28, justifyContent: 'center', alignItems: 'center', borderWidth: 1 },
  cancelBtnText: { fontSize: 16, fontWeight: 'bold' },
});
