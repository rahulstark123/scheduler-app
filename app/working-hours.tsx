import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, TextInput, Switch, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';

const DAYS = [
  { id: 'mon', label: 'Monday' },
  { id: 'tue', label: 'Tuesday' },
  { id: 'wed', label: 'Wednesday' },
  { id: 'thu', label: 'Thursday' },
  { id: 'fri', label: 'Friday' },
  { id: 'sat', label: 'Saturday' },
  { id: 'sun', label: 'Sunday' },
];

export default function WorkingHoursScreen() {
  const router = useRouter();
  const { isDark, colors } = useTheme();

  const [activeTab, setActiveTab] = useState<'hours' | 'options'>('hours');
  const [scheduleName, setScheduleName] = useState('Default Schedule');
  
  // Schedule state
  const [availability, setAvailability] = useState(
    DAYS.reduce((acc, day) => ({ 
      ...acc, 
      [day.id]: { enabled: day.id !== 'sat' && day.id !== 'sun', start: '09:00', end: '17:00' } 
    }), {})
  );

  const toggleDay = (dayId: string) => {
    setAvailability((prev: any) => ({
      ...prev,
      [dayId]: { ...prev[dayId], enabled: !prev[dayId].enabled }
    }));
  };

  const handleSave = () => {
    Alert.alert("Success", "Working hours updated successfully!");
    router.back();
  };

  const DayRow = ({ day }: any) => {
    const config = (availability as any)[day.id];
    return (
      <View style={[styles.dayRow, { borderBottomColor: colors.border }]}>
        <View style={styles.dayLeft}>
           <Switch 
             value={config.enabled} 
             onValueChange={() => toggleDay(day.id)}
             trackColor={{ false: '#EEE', true: '#000' }}
             thumbColor={config.enabled ? (isDark ? colors.primary : '#FFF') : '#FFF'}
           />
           <Text style={[styles.dayLabel, { color: config.enabled ? colors.text : colors.textMuted }]}>{day.label}</Text>
        </View>
        
        {config.enabled ? (
          <View style={styles.timeControls}>
             <TouchableOpacity style={[styles.timeBox, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                <Text style={[styles.timeText, { color: colors.text }]}>{config.start}</Text>
             </TouchableOpacity>
             <Text style={[styles.timeSep, { color: colors.textMuted }]}>—</Text>
             <TouchableOpacity style={[styles.timeBox, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                <Text style={[styles.timeText, { color: colors.text }]}>{config.end}</Text>
             </TouchableOpacity>
             <TouchableOpacity style={styles.addTimeBtn}>
                <Ionicons name="add" size={20} color={colors.text} />
             </TouchableOpacity>
          </View>
        ) : (
          <Text style={[styles.unavailableText, { color: colors.textMuted }]}>Unavailable</Text>
        )}
      </View>
    );
  };

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Ionicons name="chevron-back" size={24} color={colors.text} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: colors.text }]}>Working Hours</Text>
          <View style={{ width: 40 }} />
        </View>

        {/* Custom Tabs (Reference from Image) */}
        <View style={[styles.tabsRow, { borderBottomColor: colors.border }]}>
           <TouchableOpacity 
             style={[styles.tab, activeTab === 'hours' && { borderBottomColor: colors.text, borderBottomWidth: 2 }]}
             onPress={() => setActiveTab('hours')}
           >
              <Text style={[styles.tabText, { color: activeTab === 'hours' ? colors.text : colors.textMuted }]}>Meeting details</Text>
           </TouchableOpacity>
           <TouchableOpacity 
             style={[styles.tab, activeTab === 'options' && { borderBottomColor: colors.text, borderBottomWidth: 2 }]}
             onPress={() => setActiveTab('options')}
           >
              <Text style={[styles.tabText, { color: activeTab === 'options' ? colors.text : colors.textMuted }]}>More Options</Text>
           </TouchableOpacity>
        </View>

        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          
          {/* NAME SECTION */}
          <View style={styles.section}>
            <Text style={[styles.label, { color: colors.textSecondary }]}>Schedule Name</Text>
            <View style={[styles.inputRow, { borderBottomColor: colors.border }]}>
              <Ionicons name="calendar-outline" size={20} color={colors.textMuted} />
              <TextInput 
                style={[styles.input, { color: colors.text }]}
                value={scheduleName}
                onChangeText={setScheduleName}
                placeholder="e.g. My Default Schedule"
                placeholderTextColor={colors.textMuted}
              />
            </View>
          </View>

          {/* HOURS SECTION */}
          <View style={[styles.section, { marginTop: 10 }]}>
             <Text style={[styles.label, { color: colors.textSecondary, marginBottom: 20 }]}>Weekly Availability</Text>
             {DAYS.map(day => <DayRow key={day.id} day={day} />)}
          </View>

          <View style={{ height: 40 }} />
        </ScrollView>

        {/* BOTTOM ACTIONS */}
        <View style={[styles.footer, { borderTopColor: colors.border }]}>
           <TouchableOpacity 
             style={[styles.btnAction, styles.cancelBtn, { backgroundColor: colors.surface }]}
             onPress={() => router.back()}
           >
              <Text style={[styles.btnText, { color: colors.text }]}>Cancel</Text>
           </TouchableOpacity>
           <TouchableOpacity 
             style={[styles.btnAction, styles.saveBtn, { backgroundColor: colors.primary }]}
             onPress={handleSave}
           >
              <Text style={[styles.btnText, { color: isDark ? '#000' : '#FFF' }]}>Update</Text>
           </TouchableOpacity>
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
  tabsRow: { flexDirection: 'row', borderBottomWidth: 1, marginBottom: 10 },
  tab: { flex: 1, paddingVertical: 14, alignItems: 'center' },
  tabText: { fontSize: 14, fontWeight: 'bold' },
  scrollContent: { paddingHorizontal: 20, paddingTop: 10 },
  section: { marginBottom: 24 },
  label: { fontSize: 13, fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 12 },
  inputRow: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingBottom: 12, borderBottomWidth: 1 },
  input: { flex: 1, fontSize: 16, fontWeight: '500' },
  dayRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 16, borderBottomWidth: 1 },
  dayLeft: { flexDirection: 'row', alignItems: 'center', gap: 12, width: 120 },
  dayLabel: { fontSize: 15, fontWeight: '600' },
  timeControls: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  timeBox: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8, borderWidth: 1 },
  timeText: { fontSize: 14, fontWeight: 'bold' },
  timeSep: { fontSize: 14, fontWeight: 'bold' },
  addTimeBtn: { padding: 4, marginLeft: 4 },
  unavailableText: { fontSize: 14, fontWeight: '600' },
  footer: { flexDirection: 'row', padding: 20, gap: 16, borderTopWidth: 1 },
  btnAction: { flex: 1, height: 52, borderRadius: 26, justifyContent: 'center', alignItems: 'center' },
  btnText: { fontSize: 16, fontWeight: 'bold' },
  cancelBtn: { },
  saveBtn: { },
});
