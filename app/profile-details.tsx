import React, { useState, useMemo, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Alert, Modal, Pressable, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useTheme } from '../context/ThemeContext';

const OCCUPATIONS = ["Host / Consultant", "Freelancer", "Developer", "Designer", "Product Manager", "Coach / Mentor", "Other"];
const GENDERS = ["Male", "Female", "Other", "Prefer not to say"];

export default function ProfileDetailsScreen() {
  const router = useRouter();
  const { isDark, colors } = useTheme();

  // Form State
  const [name, setName] = useState('Rahul Raj');
  const [dob, setDob] = useState(new Date(1998, 1, 12));
  const [gender, setGender] = useState('Male');
  const [email, setEmail] = useState('rahulraj9835045@gmail.com');
  const [phone, setPhone] = useState('+91 983504XXXX');
  const [occupation, setOccupation] = useState('Developer');

  // Address State
  const [pincode, setPincode] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [loadingPincode, setLoadingPincode] = useState(false);

  // Modal States
  const [showPicker, setShowPicker] = useState<'occupation' | 'gender' | 'calendar' | null>(null);
  const [calDate, setCalDate] = useState(new Date());

  // PINCODE LOOKUP LOGIC
  useEffect(() => {
    if (pincode.length === 6) {
      fetchPincodeData(pincode);
    } else {
      setCity('');
      setState('');
    }
  }, [pincode]);

  const fetchPincodeData = async (pin: string) => {
    setLoadingPincode(true);
    try {
      // Use the freely available Indian Post Pincode API
      const response = await fetch(`https://api.postalpincode.in/pincode/${pin}`);
      const data = await response.json();
      
      if (data[0].Status === "Success") {
        const details = data[0].PostOffice[0];
        setCity(details.District);
        setState(details.State);
      } else {
        Alert.alert("Invalid Pincode", "Please enter a valid 6-digit pincode.");
      }
    } catch (error) {
      console.log("Pincode API Error:", error);
    } finally {
      setLoadingPincode(false);
    }
  };

  const handleSave = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    Alert.alert("Success", "Profile details saved successfully!");
    router.back();
  };

  const calendarData = useMemo(() => {
    const month = calDate.getMonth();
    const year = calDate.getFullYear();
    const monthName = new Intl.DateTimeFormat('en-US', { month: 'long' }).format(calDate);
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const firstDay = new Date(year, month, 1).getDay();
    const dates = Array.from({ length: daysInMonth }, (_, i) => i + 1);
    const padding = Array.from({ length: firstDay }, (_, i) => i);
    return { month, year, monthName, dates, padding };
  }, [calDate]);

  const changeMonth = (offset: number) => {
    setCalDate(new Date(calendarData.year, calendarData.month + offset, 1));
  };

  const PickerModal = ({ type, data, current, onSelect }: any) => (
    <Modal visible={showPicker === type} transparent animationType="slide" onRequestClose={() => setShowPicker(null)}>
      <Pressable style={styles.modalOverlay} onPress={() => setShowPicker(null)}>
        <View style={[styles.modalCard, { backgroundColor: colors.card }]}>
          <View style={[styles.modalHeader, { borderBottomColor: colors.border }]}>
            <Text style={[styles.modalTitle, { color: colors.text }]}>Select {type === 'occupation' ? 'Occupation' : 'Gender'}</Text>
          </View>
          {data.map((item: string) => (
            <TouchableOpacity 
              key={item} 
              style={[styles.pickerItem, { borderBottomColor: colors.border }]}
              onPress={() => { onSelect(item); setShowPicker(null); }}
            >
              <Text style={[styles.pickerItemText, { color: colors.text }]}>{item}</Text>
              {current === item && <Ionicons name="checkmark" size={20} color={colors.accent} />}
            </TouchableOpacity>
          ))}
          <TouchableOpacity style={styles.closeBtn} onPress={() => setShowPicker(null)}>
            <Text style={[styles.closeBtnText, { color: colors.danger }]}>Cancel</Text>
          </TouchableOpacity>
        </View>
      </Pressable>
    </Modal>
  );

  const CalendarPicker = () => (
    <Modal visible={showPicker === 'calendar'} transparent animationType="fade" onRequestClose={() => setShowPicker(null)}>
      <Pressable style={styles.modalOverlay} onPress={() => setShowPicker(null)}>
        <View style={[styles.calCard, { backgroundColor: colors.card }]}>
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
            {['S','M','T','W','T','F','S'].map((d, i) => <Text key={i} style={[styles.calDayLabel, { color: colors.textMuted }]}>{d}</Text>)}
          </View>
          <View style={styles.calGrid}>
            {calendarData.padding.map(p => <View key={`p-${p}`} style={styles.calCell} />)}
            {calendarData.dates.map(d => (
              <TouchableOpacity 
                key={d} 
                style={[styles.calCell, dob.getDate() === d && dob.getMonth() === calendarData.month && dob.getFullYear() === calendarData.year && { backgroundColor: colors.primary, borderRadius: 20 }]}
                onPress={() => { setDob(new Date(calendarData.year, calendarData.month, d)); setShowPicker(null); }}
              >
                <Text style={[styles.calDateText, { color: dob.getDate() === d && dob.getMonth() === calendarData.month && dob.getFullYear() === calendarData.year ? (isDark ? '#000' : '#FFF') : colors.text }]}>{d}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </Pressable>
    </Modal>
  );

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <View style={styles.container}>
        <View style={[styles.header, { borderBottomColor: colors.border }]}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Ionicons name="chevron-back" size={24} color={colors.text} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: colors.text }]}>Profile Details</Text>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <View style={styles.avatarContainer}>
            <View style={[styles.avatar, { backgroundColor: colors.primary }]}>
                <Text style={[styles.avatarText, { color: isDark ? '#000' : '#FFF' }]}>R</Text>
            </View>
            <TouchableOpacity style={[styles.editBadge, { backgroundColor: colors.accent }]}>
                <Ionicons name="camera" size={16} color="#FFF" />
            </TouchableOpacity>
          </View>

          <View style={styles.formContainer}>
            {/* Personal Info */}
            <View style={styles.inputGroup}>
              <Text style={[styles.label, { color: colors.textSecondary }]}>Name</Text>
              <TextInput style={[styles.input, { backgroundColor: colors.surface, color: colors.text, borderColor: colors.border }]} value={name} onChangeText={setName} />
            </View>

            <View style={styles.inputGroup}>
              <Text style={[styles.label, { color: colors.textSecondary }]}>Date of Birth</Text>
              <TouchableOpacity style={[styles.input, styles.pickerTrigger, { backgroundColor: colors.surface, borderColor: colors.border }]} onPress={() => setShowPicker('calendar')}>
                <Text style={{ color: colors.text, fontSize: 15 }}>{dob.toDateString()}</Text>
                <Ionicons name="calendar-outline" size={18} color={colors.textMuted} />
              </TouchableOpacity>
            </View>

            <View style={styles.inputGroup}>
              <Text style={[styles.label, { color: colors.textSecondary }]}>Gender</Text>
              <TouchableOpacity style={[styles.input, styles.pickerTrigger, { backgroundColor: colors.surface, borderColor: colors.border }]} onPress={() => setShowPicker('gender')}>
                <Text style={{ color: colors.text, fontSize: 15 }}>{gender}</Text>
                <Ionicons name="chevron-down" size={18} color={colors.textMuted} />
              </TouchableOpacity>
            </View>

            {/* ADDRESS SECTION (SMART AUTO-FILL) */}
            <View style={styles.sectionHeader}>
               <Text style={[styles.sectionTitle, { color: colors.text }]}>Address Details</Text>
            </View>

            <View style={styles.inputGroup}>
              <Text style={[styles.label, { color: colors.textSecondary }]}>Pincode</Text>
              <View style={[styles.input, styles.inputWithIcon, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                <TextInput 
                  style={{ flex: 1, color: colors.text, fontSize: 15 }} 
                  value={pincode} 
                  onChangeText={setPincode} 
                  keyboardType="number-pad" 
                  maxLength={6}
                  placeholder="Enter 6-digit pincode"
                  placeholderTextColor={colors.textMuted}
                />
                {loadingPincode && <ActivityIndicator size="small" color={colors.accent} />}
              </View>
            </View>

            <View style={styles.row}>
               <View style={[styles.inputGroup, { flex: 1, marginRight: 8 }]}>
                  <Text style={[styles.label, { color: colors.textSecondary }]}>City</Text>
                  <TextInput 
                    style={[styles.input, { backgroundColor: colors.surface, color: colors.text, borderColor: colors.border }]} 
                    value={city} 
                    onChangeText={setCity} 
                    placeholder="Enter City"
                    placeholderTextColor={colors.textMuted}
                  />
               </View>
               <View style={[styles.inputGroup, { flex: 1, marginLeft: 8 }]}>
                  <Text style={[styles.label, { color: colors.textSecondary }]}>State</Text>
                  <TextInput 
                    style={[styles.input, { backgroundColor: colors.surface, color: colors.text, borderColor: colors.border }]} 
                    value={state} 
                    onChangeText={setState} 
                    placeholder="Enter State"
                    placeholderTextColor={colors.textMuted}
                  />
               </View>
            </View>

            <View style={[styles.sectionHeader, { marginTop: 12 }]}>
               <Text style={[styles.sectionTitle, { color: colors.text }]}>Professional Details</Text>
            </View>

            <View style={styles.inputGroup}>
              <Text style={[styles.label, { color: colors.textSecondary }]}>Email</Text>
              <TextInput style={[styles.input, { backgroundColor: colors.surface, color: colors.text, borderColor: colors.border }]} value={email} onChangeText={setEmail} keyboardType="email-address" />
            </View>

            <View style={styles.inputGroup}>
              <Text style={[styles.label, { color: colors.textSecondary }]}>Contact Number</Text>
              <TextInput style={[styles.input, { backgroundColor: colors.surface, color: colors.text, borderColor: colors.border }]} value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
            </View>

            <View style={styles.inputGroup}>
              <Text style={[styles.label, { color: colors.textSecondary }]}>Occupation</Text>
              <TouchableOpacity style={[styles.input, styles.pickerTrigger, { backgroundColor: colors.surface, borderColor: colors.border }]} onPress={() => setShowPicker('occupation')}>
                <Text style={{ color: colors.text, fontSize: 15 }}>{occupation}</Text>
                <Ionicons name="chevron-down" size={18} color={colors.textMuted} />
              </TouchableOpacity>
            </View>
          </View>

          <TouchableOpacity style={[styles.saveBtn, { backgroundColor: colors.primary }]} onPress={handleSave}>
            <Text style={[styles.saveBtnText, { color: isDark ? '#000' : '#FFF' }]}>Save Settings</Text>
          </TouchableOpacity>
          <View style={{ height: 40 }} />
        </ScrollView>

        <PickerModal type="occupation" data={OCCUPATIONS} current={occupation} onSelect={setOccupation} />
        <PickerModal type="gender" data={GENDERS} current={gender} onSelect={setGender} />
        <CalendarPicker />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 12, borderBottomWidth: 1 },
  backBtn: { padding: 8 },
  headerTitle: { fontSize: 18, fontWeight: 'bold' },
  scrollContent: { padding: 24 },
  avatarContainer: { alignSelf: 'center', marginBottom: 30 },
  avatar: { width: 90, height: 90, borderRadius: 45, justifyContent: 'center', alignItems: 'center', elevation: 4 },
  avatarText: { fontSize: 36, fontWeight: 'bold' },
  editBadge: { position: 'absolute', bottom: 0, right: 0, width: 28, height: 28, borderRadius: 14, justifyContent: 'center', alignItems: 'center', borderWidth: 2, borderColor: '#FFF' },
  formContainer: { width: '100%', marginBottom: 32 },
  sectionHeader: { marginVertical: 16 },
  sectionTitle: { fontSize: 15, fontWeight: 'bold', letterSpacing: 0.5 },
  inputGroup: { marginBottom: 16 },
  label: { fontSize: 12, fontWeight: '600', marginBottom: 8, letterSpacing: 0.5 },
  input: { height: 50, borderRadius: 12, paddingHorizontal: 16, fontSize: 15, borderWidth: 1, justifyContent: 'center' },
  inputWithIcon: { flexDirection: 'row', alignItems: 'center' },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  pickerTrigger: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  saveBtn: { height: 56, borderRadius: 28, justifyContent: 'center', alignItems: 'center', elevation: 4, marginTop: 10 },
  saveBtnText: { fontSize: 17, fontWeight: 'bold' },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  modalCard: { borderTopLeftRadius: 30, borderTopRightRadius: 30, paddingTop: 20, paddingBottom: 40, paddingHorizontal: 24 },
  modalHeader: { paddingVertical: 16, borderBottomWidth: 1, marginBottom: 12 },
  modalTitle: { fontSize: 18, fontWeight: 'bold', textAlign: 'center' },
  pickerItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 18, borderBottomWidth: 1 },
  pickerItemText: { fontSize: 16, fontWeight: '500' },
  closeBtn: { marginTop: 24, alignItems: 'center' },
  closeBtnText: { fontSize: 16, fontWeight: '600' },
  calCard: { width: '85%', alignSelf: 'center', marginBottom: 'auto', marginTop: 'auto', borderRadius: 24, padding: 20, elevation: 12 },
  calHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  navBtn: { width: 36, height: 36, borderRadius: 18, justifyContent: 'center', alignItems: 'center' },
  calMonthName: { fontSize: 18, fontWeight: 'bold' },
  daysRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 },
  calDayLabel: { width: 32, textAlign: 'center', fontSize: 12, fontWeight: 'bold' },
  calGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'flex-start' },
  calCell: { width: '14.28%', height: 40, justifyContent: 'center', alignItems: 'center' },
  calDateText: { fontSize: 14 }
});
