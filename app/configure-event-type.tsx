import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, TextInput, Alert, Modal, Pressable, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import Animated, { useSharedValue, useAnimatedStyle, withTiming, Easing, runOnJS } from 'react-native-reanimated';
import { useTheme } from '../context/ThemeContext';

const DURATIONS = ["15 min", "30 min", "45 min", "60 min"];
const EVENT_COLORS = [
  { id: 'black', value: '#000000', label: 'Classic Black' },
  { id: 'violet', value: '#7C4DFF', label: 'Ansh Violet' },
  { id: 'blue', value: '#00B0FF', label: 'Ocean Blue' },
  { id: 'green', value: '#00E676', label: 'Eco Green' },
  { id: 'red', value: '#FF5252', label: 'Urgent Red' },
  { id: 'amber', value: '#FFC107', label: 'Warm Amber' },
];
const LOCATIONS = [
  { id: 'google', name: 'Google Meet', icon: 'google', iconType: 'MaterialCommunityIcons' },
  { id: 'zoom', name: 'Zoom', icon: 'video-outline', iconType: 'Ionicons' },
  { id: 'phone', name: 'Phone Call', icon: 'call-outline', iconType: 'Ionicons' },
  { id: 'person', name: 'In-person Meeting', icon: 'location-outline', iconType: 'Ionicons' },
];

export default function ConfigureEventTypeScreen() {
  const router = useRouter();
  const { type } = useLocalSearchParams();
  const { isDark, colors } = useTheme();

  // Settings State
  const [eventName, setEventName] = useState('');
  const [duration, setDuration] = useState("30 min");
  const [location, setLocation] = useState(LOCATIONS[0]);
  const [selectedColor, setSelectedColor] = useState(EVENT_COLORS[0]);
  
  // Modal Visibility State
  const [activeModal, setActiveModal] = useState<'duration' | 'location' | 'color' | null>(null);

  // Reanimated values for smooth Bottom Sheet (identical to Plus button logic)
  const overlayOpacity = useSharedValue(0);
  const translateY = useSharedValue(600);

  const openSheet = useCallback((modal: 'duration' | 'location' | 'color') => {
    setActiveModal(modal);
    overlayOpacity.value = withTiming(1, { duration: 250 });
    translateY.value = withTiming(0, { 
      duration: 350, 
      easing: Easing.out(Easing.cubic) 
    });
  }, []);

  const closeSheet = useCallback(() => {
    overlayOpacity.value = withTiming(0, { duration: 200 });
    translateY.value = withTiming(600, { 
        duration: 250, 
        easing: Easing.in(Easing.cubic) 
    }, () => {
        runOnJS(setActiveModal)(null);
    });
  }, []);

  // Advanced State
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [bufferBefore, setBufferBefore] = useState(false);
  const [bufferAfter, setBufferAfter] = useState(true);
  const [hideEvent, setHideEvent] = useState(false);
  
  const advancedHeight = useSharedValue(0);
  const advancedOpacity = useSharedValue(0);

  const toggleAdvanced = () => {
    const newValue = !showAdvanced;
    setShowAdvanced(newValue);
    advancedHeight.value = withTiming(newValue ? 280 : 0, { duration: 300 });
    advancedOpacity.value = withTiming(newValue ? 1 : 0, { duration: 250 });
  };

  const handleCreate = () => {
    if (!eventName) {
        Alert.alert("Missing Name", "Please name your event type.");
        return;
    }
    Alert.alert("Success", "Event type created successfully!");
    router.replace('/(tabs)');
  };

  const animatedAdvancedStyle = useAnimatedStyle(() => ({
    height: advancedHeight.value,
    opacity: advancedOpacity.value,
    overflow: 'hidden',
  }));

  const animatedOverlayStyle = useAnimatedStyle(() => ({
    opacity: overlayOpacity.value,
    backgroundColor: 'rgba(0,0,0,0.5)',
  }));

  const animatedSheetStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  const ConfigRow = ({ icon, label, value, onPress, isNav = true, leftElement = null }: any) => (
    <TouchableOpacity 
      style={[styles.configRow, { backgroundColor: colors.card, borderColor: colors.border }]}
      onPress={onPress}
      activeOpacity={0.7}
      disabled={!onPress}
    >
      <View style={styles.configRowLeft}>
        {leftElement ? leftElement : (
          <View style={[styles.iconBox, { backgroundColor: colors.surface }]}>
             <Ionicons name={icon} size={20} color={colors.text} />
          </View>
        )}
        <View>
          <Text style={[styles.rowLabel, { color: colors.textSecondary }]}>{label}</Text>
          <Text style={[styles.rowValue, { color: colors.text }]}>{value}</Text>
        </View>
      </View>
      {isNav && <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />}
    </TouchableOpacity>
  );

  const AdvancedToggle = ({ label, value, onToggle, icon }: any) => (
    <View style={[styles.advToggleRow, { borderBottomColor: colors.border }]}>
      <View style={styles.advToggleLeft}>
         <Ionicons name={icon} size={18} color={colors.textSecondary} />
         <Text style={[styles.advLabel, { color: colors.text }]}>{label}</Text>
      </View>
      <Switch 
        value={value} 
        onValueChange={onToggle}
        trackColor={{ false: '#EEE', true: '#000' }}
        thumbColor={value ? (isDark ? colors.primary : '#FFF') : '#FFF'}
      />
    </View>
  );

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Ionicons name="close" size={26} color={colors.text} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: colors.text }]}>Event Configuration</Text>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <View style={styles.heroSection}>
             <Text style={[styles.heroText, { color: colors.text }]}>Setting up your {type}</Text>
             <Text style={[styles.heroSub, { color: colors.textSecondary }]}>Fine-tune your meeting details below.</Text>
          </View>

          <View style={[styles.nameCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
             <Text style={[styles.inputLabel, { color: colors.textSecondary }]}>EVENT NAME</Text>
             <TextInput 
               style={[styles.nameInput, { color: colors.text }]}
               placeholder="e.g. Discovery Call"
               placeholderTextColor={colors.textMuted}
               value={eventName}
               onChangeText={setEventName}
               autoFocus
             />
          </View>

          <View style={styles.settingsGroup}>
             <ConfigRow icon="time-outline" label="Duration" value={duration} onPress={() => openSheet('duration')} />
             <ConfigRow 
                label="Event Color" 
                value={selectedColor.label} 
                onPress={() => openSheet('color')}
                leftElement={<View style={[styles.colorBox, { backgroundColor: selectedColor.value, borderColor: colors.border }]} />}
             />
             <ConfigRow icon="videocam-outline" label="Location" value={location.name} onPress={() => openSheet('location')} />
             <ConfigRow icon="calendar-outline" label="Availability" value="Working Hours" onPress={() => Alert.alert("Availability", "Select schedule.")} />
          </View>

          <TouchableOpacity style={[styles.advancedBtn, { marginTop: 20 }]} onPress={toggleAdvanced} activeOpacity={0.6}>
             <Text style={[styles.advancedText, { color: colors.textMuted }]}>Advanced Settings</Text>
             <Ionicons name={showAdvanced ? "chevron-up" : "chevron-down"} size={14} color={colors.textMuted} />
          </TouchableOpacity>

          <Animated.View style={animatedAdvancedStyle}>
             <View style={[styles.advancedContent, { backgroundColor: colors.card, borderColor: colors.border }]}>
                <AdvancedToggle label="Buffer time before event" value={bufferBefore} onToggle={setBufferBefore} icon="hourglass-outline" />
                <AdvancedToggle label="Buffer time after event" value={bufferAfter} onToggle={setBufferAfter} icon="timer-outline" />
                <AdvancedToggle label="Hide from profile page" value={hideEvent} onToggle={setHideEvent} icon="eye-off-outline" />
             </View>
          </Animated.View>
        </ScrollView>

        <View style={[styles.footer, { backgroundColor: colors.background, borderTopColor: colors.border }]}>
           <TouchableOpacity style={[styles.createBtn, { backgroundColor: eventName ? colors.primary : colors.surface }]} onPress={handleCreate}>
              <Text style={[styles.createBtnText, { color: eventName ? (isDark ? '#000' : '#FFF') : colors.textSecondary }]}>Finalize Event Type</Text>
           </TouchableOpacity>
        </View>

        {/* REANIMATED CUSTOM BOTTOM SHEET MODAL */}
        <Modal visible={activeModal !== null} transparent animationType="none" onRequestClose={closeSheet}>
            <View style={styles.modalRoot}>
                <Animated.View style={[styles.modalOverlay, animatedOverlayStyle]}>
                    <Pressable style={styles.flexOne} onPress={closeSheet} />
                </Animated.View>
                <Animated.View style={[styles.bottomSheet, animatedSheetStyle, { backgroundColor: colors.card }]}>
                    <View style={[styles.modalHandle, { backgroundColor: colors.border }]} />
                    
                    {activeModal === 'duration' && (
                        <>
                            <Text style={[styles.modalTitle, { color: colors.text }]}>Select Duration</Text>
                            <View style={styles.durationGrid}>
                                {DURATIONS.map(d => (
                                    <TouchableOpacity 
                                        key={d} 
                                        style={[styles.durationItem, duration === d && { backgroundColor: colors.primary, borderColor: colors.primary }]}
                                        onPress={() => { setDuration(d); closeSheet(); }}
                                    >
                                        <Text style={[styles.durationItemText, { color: duration === d ? (isDark ? '#000' : '#FFF') : colors.text }]}>{d}</Text>
                                    </TouchableOpacity>
                                ))}
                            </View>
                        </>
                    )}

                    {activeModal === 'color' && (
                        <>
                            <Text style={[styles.modalTitle, { color: colors.text }]}>Select Event Color</Text>
                            <View style={styles.colorGrid}>
                                {EVENT_COLORS.map(c => (
                                    <TouchableOpacity 
                                        key={c.id} 
                                        style={[styles.colorItem, selectedColor.id === c.id && { borderColor: colors.text, borderWidth: 2 }]}
                                        onPress={() => { setSelectedColor(c); closeSheet(); }}
                                    >
                                        <View style={[styles.colorCircle, { backgroundColor: c.value }]} />
                                        <Text style={[styles.colorLabel, { color: colors.text }]}>{c.label}</Text>
                                    </TouchableOpacity>
                                ))}
                            </View>
                        </>
                    )}

                    {activeModal === 'location' && (
                        <>
                            <Text style={[styles.modalTitle, { color: colors.text }]}>Select Location</Text>
                            {LOCATIONS.map(loc => {
                                const IconComp: any = loc.iconType === 'Ionicons' ? Ionicons : MaterialCommunityIcons;
                                return (
                                    <TouchableOpacity 
                                        key={loc.id} 
                                        style={[styles.locItem, { borderBottomColor: colors.border }]}
                                        onPress={() => { setLocation(loc); closeSheet(); }}
                                    >
                                        <View style={styles.locItemLeft}>
                                            <View style={[styles.locIconBox, { backgroundColor: colors.surface }]}>
                                                <IconComp name={loc.icon} size={20} color={colors.text} />
                                            </View>
                                            <Text style={[styles.locName, { color: colors.text }]}>{loc.name}</Text>
                                        </View>
                                        {location.id === loc.id && <Ionicons name="checkmark-circle" size={24} color={colors.text} />}
                                    </TouchableOpacity>
                                );
                            })}
                        </>
                    )}
                    <View style={{ height: 40 }} />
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
  flexOne: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 12 },
  backBtn: { padding: 4 },
  headerTitle: { fontSize: 16, fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: 1 },
  scrollContent: { paddingHorizontal: 24, paddingTop: 20, paddingBottom: 100 },
  heroSection: { marginBottom: 32 },
  heroText: { fontSize: 26, fontWeight: 'bold' },
  heroSub: { fontSize: 15, marginTop: 4 },
  nameCard: { padding: 20, borderRadius: 24, borderWidth: 1, marginBottom: 24, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.05, shadowRadius: 10, elevation: 2 },
  inputLabel: { fontSize: 11, fontWeight: 'bold', letterSpacing: 1, marginBottom: 12 },
  nameInput: { fontSize: 22, fontWeight: 'bold', padding: 0 },
  settingsGroup: { gap: 12 },
  configRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, borderRadius: 20, borderWidth: 1 },
  configRowLeft: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  iconBox: { width: 44, height: 44, borderRadius: 14, justifyContent: 'center', alignItems: 'center' },
  colorBox: { width: 44, height: 44, borderRadius: 14, borderWidth: 1 },
  rowLabel: { fontSize: 12, fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: 0.5 },
  rowValue: { fontSize: 16, fontWeight: '600', marginTop: 1 },
  advancedBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, padding: 10 },
  advancedText: { fontSize: 14, fontWeight: '600' },
  advancedContent: { marginTop: 10, borderRadius: 24, padding: 16, borderWidth: 1 },
  advToggleRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 14, borderBottomWidth: 1 },
  advToggleLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  advLabel: { fontSize: 15, fontWeight: '600' },
  footer: { padding: 24, borderTopWidth: 1 },
  createBtn: { height: 60, borderRadius: 30, justifyContent: 'center', alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 10, elevation: 4 },
  createBtnText: { fontSize: 17, fontWeight: 'bold' },
  modalRoot: { flex: 1, justifyContent: 'flex-end' },
  modalOverlay: { ...StyleSheet.absoluteFillObject },
  bottomSheet: { borderTopLeftRadius: 36, borderTopRightRadius: 36, padding: 28, paddingBottom: 20 },
  modalHandle: { width: 40, height: 4, borderRadius: 2, alignSelf: 'center', marginBottom: 24 },
  modalTitle: { fontSize: 22, fontWeight: 'bold', marginBottom: 24, textAlign: 'center' },
  durationGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, justifyContent: 'center' },
  durationItem: { width: '45%', height: 60, borderRadius: 18, borderWidth: 1, borderColor: '#EEE', justifyContent: 'center', alignItems: 'center' },
  durationItemText: { fontSize: 16, fontWeight: 'bold' },
  colorGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 16, justifyContent: 'center' },
  colorItem: { width: '45%', height: 74, borderRadius: 18, justifyContent: 'center', alignItems: 'center', gap: 8, padding: 8, borderWidth: 1, borderColor: '#EEE' },
  colorCircle: { width: 24, height: 24, borderRadius: 12 },
  colorLabel: { fontSize: 12, fontWeight: '600' },
  locItem: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 18, borderBottomWidth: 1 },
  locItemLeft: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  locIconBox: { width: 44, height: 44, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  locName: { fontSize: 17, fontWeight: '600' }
});
