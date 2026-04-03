import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Clipboard, Pressable, Dimensions, Modal } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withTiming, 
  Easing,
  runOnJS 
} from 'react-native-reanimated';
import { useTheme } from '../../context/ThemeContext';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// Dummy data for Today's Appointments
const TODAY_APPOINTMENTS = [
  { id: '1', name: 'Alice Johnson', time: '10:00 AM', status: 'Confirmed', tag: 'Today' },
  { id: '2', name: 'Bob Smith', time: '02:30 PM', status: 'Confirmed', tag: 'Today' },
  { id: '3', name: 'Charlie Davis', time: '04:15 PM', status: 'Confirmed', tag: 'Today' },
];

export default function HomeDashboard() {
  const router = useRouter();
  const { isDark, colors } = useTheme();
  const username = "demo_user";
  const bookingLink = `ansh.app/${username}`;
  const [copied, setCopied] = useState(false);
  
  // Calendar State
  const [showCalendar, setShowCalendar] = useState(false);
  const [currentDate, setCurrentDate] = useState(new Date());

  // Animation values
  const calOpacity = useSharedValue(0);
  const calScale = useSharedValue(0.9);

  const openCalendar = useCallback(() => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setShowCalendar(true);
    calOpacity.value = withTiming(1, { duration: 250 });
    calScale.value = withTiming(1, { duration: 300, easing: Easing.out(Easing.cubic) });
  }, []);

  const closeCalendar = useCallback(() => {
    calOpacity.value = withTiming(0, { duration: 200 });
    calScale.value = withTiming(0.9, { duration: 200 }, () => {
      runOnJS(setShowCalendar)(false);
    });
  }, []);

  const handleCopy = () => {
    Clipboard.setString(`https://${bookingLink}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Memoized Date Math
  const calendarData = useMemo(() => {
    const month = currentDate.getMonth();
    const year = currentDate.getFullYear();
    const monthName = new Intl.DateTimeFormat('en-US', { month: 'long' }).format(currentDate);
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const firstDay = new Date(year, month, 1).getDay();
    const dates = Array.from({ length: daysInMonth }, (_, i) => i + 1);
    const padding = Array.from({ length: firstDay }, (_, i) => i);
    return { month, year, monthName, dates, padding };
  }, [currentDate]);

  const changeMonth = (offset: number) => {
    const nextDate = new Date(calendarData.year, calendarData.month + offset, 1);
    setCurrentDate(nextDate);
  };

  const isToday = (day: number) => {
    const today = new Date();
    return today.getDate() === day && today.getMonth() === calendarData.month && today.getFullYear() === calendarData.year;
  };

  const animatedCalStyle = useAnimatedStyle(() => ({
    opacity: calOpacity.value,
    transform: [{ scale: calScale.value }],
  }));

  const renderTopGrid = () => (
    <View style={styles.gridContainer}>
      <View style={styles.gridRow}>
        <View style={[styles.summaryCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Ionicons name="calendar-outline" size={24} color={colors.text} />
          <Text style={[styles.cardValue, { color: colors.text }]}>3</Text>
          <Text style={[styles.cardLabel, { color: colors.textSecondary }]}>Bookings Today</Text>
        </View>
        <TouchableOpacity 
          style={[styles.summaryCard, { backgroundColor: colors.card, borderColor: colors.border }]} 
          onPress={() => router.push('/bookings')}
        >
          <Ionicons name="time-outline" size={24} color={colors.text} />
          <Text style={[styles.cardValue, { color: colors.text }]}>5</Text>
          <Text style={[styles.cardLabel, { color: colors.textSecondary }]}>Upcoming</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.gridRow}>
        <TouchableOpacity 
          style={[styles.summaryCard, { backgroundColor: colors.card, borderColor: colors.border }]} 
          onPress={() => router.push('/settings')}
        >
          <Ionicons name="timer-outline" size={24} color={colors.text} />
          <Text style={[styles.cardValue, { color: colors.text }]}>9AM–6PM</Text>
          <Text style={[styles.cardLabel, { color: colors.textSecondary }]}>Available Today</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.summaryCard, { backgroundColor: colors.card, borderColor: colors.border }]} onPress={handleCopy}>
          <Ionicons name="link-outline" size={24} color={colors.accent} />
          <Text style={[styles.cardValue, { color: colors.accent }]}>{username}</Text>
          <Text style={[styles.cardLabel, { color: colors.textSecondary }]}>{copied ? 'Copied!' : 'My Link'}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderAppointment = ({ item }: { item: any }) => (
    <TouchableOpacity 
      activeOpacity={0.7} 
      onPress={() => router.push({
        pathname: '/booking-detail',
        params: { clientName: item.name, date: '12 Feb 2026', time: item.time }
      })}
    >
      <View style={[styles.appointmentCard, { borderBottomColor: colors.border }]}>
        <View style={styles.appointmentInfo}>
          <Text style={[styles.clientName, { color: colors.text }]}>{item.name}</Text>
          <Text style={[styles.appointmentTime, { color: colors.textSecondary }]}>{item.time}</Text>
        </View>
        <View style={[styles.tagContainer, { backgroundColor: isDark ? '#1A2E1C' : '#E8F5E9' }]}>
          <Text style={[styles.tagText, { color: isDark ? '#4ADE80' : '#2E7D32' }]}>{item.tag}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={[styles.headerTitle, { color: colors.text }]}>Ansh Bookings</Text>
          <View style={styles.headerActions}>
            <TouchableOpacity onPress={() => console.log('Notifications')} style={styles.headerIcon}>
              <Ionicons name="notifications-outline" size={24} color={colors.text} />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => router.push('/settings')}>
              <View style={[styles.profileCircle, { backgroundColor: colors.primary }]}>
                <Text style={[styles.profileText, { color: isDark ? '#000' : '#FFF' }]}>R</Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>

        <ScrollView showsVerticalScrollIndicator={false}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Overview</Text>
          {renderTopGrid()}
          <View style={styles.appointmentsHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Today's Appointments</Text>
            <TouchableOpacity onPress={() => router.push('/bookings')}>
                <Text style={[styles.viewAllText, { color: colors.accent }]}>View All</Text>
            </TouchableOpacity>
          </View>

          {TODAY_APPOINTMENTS.map(item => (
            <React.Fragment key={item.id}>
               {renderAppointment({ item })}
            </React.Fragment>
          ))}

          <View style={[styles.insightsBox, { backgroundColor: isDark ? '#111' : '#F0F7FF', borderColor: colors.border }]}>
             <Ionicons name="trending-up" size={18} color={colors.accent} />
             <Text style={[styles.insightsText, { color: colors.accent }]}>You had 12 bookings this week</Text>
          </View>
          <View style={{ height: 100 }} />
        </ScrollView>

        <TouchableOpacity style={[styles.fab, { backgroundColor: colors.primary }]} onPress={openCalendar} activeOpacity={0.8}>
          <Ionicons name="calendar" size={24} color={isDark ? '#000' : '#FFF'} />
          <Text style={[styles.fabText, { color: isDark ? '#000' : '#FFF' }]}>Check Dates</Text>
        </TouchableOpacity>

        <Modal
          visible={showCalendar}
          transparent={true}
          animationType="none"
          onRequestClose={closeCalendar}
        >
          <View style={styles.calWrapper}>
            <Pressable style={styles.calOverlay} onPress={closeCalendar} />
            <Animated.View style={[styles.calCard, animatedCalStyle, { backgroundColor: colors.card, borderBlockColor: colors.border }]}>
              <View style={styles.calHeader}>
                <TouchableOpacity onPress={() => changeMonth(-1)} style={[styles.navBtn, { backgroundColor: colors.surface }]}>
                  <Ionicons name="chevron-back" size={20} color={colors.text} />
                </TouchableOpacity>
                <Text style={[styles.calMonthName, { color: colors.text }]}>{calendarData.monthName} {calendarData.year}</Text>
                <TouchableOpacity onPress={() => changeMonth(1)} style={[styles.navBtn, { backgroundColor: colors.surface }]}>
                  <Ionicons name="chevron-forward" size={20} color={colors.text} />
                </TouchableOpacity>
              </View>
              
              <View style={styles.daysRow}>
                {['S','M','T','W','T','F','S'].map((d, i) => (
                  <Text key={i} style={[styles.calDayLabel, { color: colors.textMuted }]}>{d}</Text>
                ))}
              </View>
              
              <View style={styles.calGrid}>
                {calendarData.padding.map(p => <View key={`p-${p}`} style={styles.calCell} />)}
                {calendarData.dates.map(d => (
                  <TouchableOpacity 
                    key={`d-${calendarData.month}-${d}`} 
                    style={[styles.calCell, isToday(d) && [{ backgroundColor: colors.primary }, styles.selDate]]}
                  >
                    <Text style={[styles.calDateText, { color: isToday(d) ? (isDark ? '#000' : '#FFF') : colors.text }]}>{d}</Text>
                  </TouchableOpacity>
                ))}
              </View>
              <TouchableOpacity style={[styles.calCloseBtn, { backgroundColor: colors.surface }]} onPress={closeCalendar}>
                <Text style={[styles.calCloseBtnText, { color: colors.text }]}>Done</Text>
              </TouchableOpacity>
            </Animated.View>
          </View>
        </Modal>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  container: { flex: 1 },
  header: { paddingHorizontal: 24, paddingTop: 8, paddingBottom: 24, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  headerTitle: { fontSize: 22, fontWeight: 'bold' },
  headerActions: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  headerIcon: { padding: 2 },
  profileCircle: { width: 36, height: 36, borderRadius: 18, justifyContent: 'center', alignItems: 'center' },
  profileText: { fontSize: 14, fontWeight: 'bold' },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', paddingHorizontal: 24, marginBottom: 16 },
  gridContainer: { paddingHorizontal: 16, marginBottom: 32 },
  gridRow: { flexDirection: 'row', marginBottom: 12 },
  summaryCard: { flex: 1, borderRadius: 12, padding: 16, marginHorizontal: 8, borderWidth: 1 },
  cardValue: { fontSize: 18, fontWeight: 'bold', marginTop: 8 },
  cardLabel: { fontSize: 12, marginTop: 2 },
  appointmentsHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingRight: 24 },
  viewAllText: { fontSize: 14, fontWeight: '500', marginBottom: 16 },
  appointmentCard: { paddingVertical: 16, paddingHorizontal: 24, borderBottomWidth: 1, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  appointmentInfo: { flex: 1 },
  clientName: { fontSize: 16, fontWeight: '600' },
  appointmentTime: { fontSize: 14, marginTop: 2 },
  tagContainer: { paddingVertical: 4, paddingHorizontal: 10, borderRadius: 12 },
  tagText: { fontSize: 10, fontWeight: 'bold', textTransform: 'uppercase' },
  insightsBox: { margin: 24, padding: 16, borderRadius: 12, flexDirection: 'row', alignItems: 'center', gap: 8 },
  insightsText: { fontSize: 14, fontWeight: '500' },
  fab: { position: 'absolute', bottom: 24, right: 24, paddingHorizontal: 20, paddingVertical: 14, borderRadius: 30, flexDirection: 'row', alignItems: 'center', elevation: 8, zIndex: 100 },
  fabText: { fontSize: 15, fontWeight: 'bold', marginLeft: 8 },
  calWrapper: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  calOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.5)' },
  calCard: { width: '88%', borderRadius: 24, padding: 20, elevation: 12 },
  calHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  navBtn: { width: 36, height: 36, borderRadius: 18, justifyContent: 'center', alignItems: 'center' },
  calMonthName: { fontSize: 18, fontWeight: 'bold' },
  daysRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 },
  calDayLabel: { width: 36, textAlign: 'center', fontSize: 12, fontWeight: 'bold' },
  calGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'flex-start' },
  calCell: { width: '14.28%', height: 40, justifyContent: 'center', alignItems: 'center' },
  calDateText: { fontSize: 14 },
  selDate: { borderRadius: 20 },
  calCloseBtn: { marginTop: 24, paddingVertical: 14, borderRadius: 16, alignItems: 'center' },
  calCloseBtnText: { fontWeight: 'bold' }
});
