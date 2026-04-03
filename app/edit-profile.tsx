import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';

export default function EditProfileScreen() {
  const router = useRouter();
  const { isDark, colors } = useTheme();

  const handleDelete = () => {
    Alert.alert(
      "Delete Account",
      "Are you sure you want to permanently delete your account?",
      [
        { text: "Cancel", style: "cancel" },
        { text: "Delete", style: "destructive", onPress: () => router.replace('/auth') }
      ]
    );
  };

  const EditOption = ({ label, route }: any) => (
    <TouchableOpacity 
      style={[styles.optionItem, { borderBottomColor: colors.border }]}
      onPress={() => route ? router.push(route) : Alert.alert("Coming Soon", "This feature is being developed.")}
    >
      <Text style={[styles.optionText, { color: colors.text }]}>{label}</Text>
      <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <View style={styles.container}>
        {/* Header */}
        <View style={[styles.header, { backgroundColor: colors.card, borderBottomColor: colors.border }]}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Ionicons name="chevron-back" size={24} color={colors.text} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: colors.text }]}>Edit Profile</Text>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          
          {/* LIST CARD */}
          <View style={[styles.listCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <EditOption label="Profile Details" route="/profile-details" />
            <EditOption label="Working Hours" route="/working-hours" />
            <EditOption label="Special Working Hours" />
            <EditOption label="Unavailability" />
          </View>

          {/* DELETE BUTTON CARD */}
          <TouchableOpacity 
            style={[styles.listCard, styles.deleteCard, { backgroundColor: colors.card, borderColor: isDark ? colors.border : '#FFEBEB' }]}
            onPress={handleDelete}
          >
            <View style={styles.deleteButtonInner}>
              <Text style={[styles.deleteText, { color: colors.danger }]}>Delete Account</Text>
            </View>
          </TouchableOpacity>

        </ScrollView>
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
  scrollContent: { padding: 20, paddingTop: 30 },
  listCard: { borderRadius: 16, paddingHorizontal: 16, marginBottom: 24, borderWidth: 1, elevation: 2 },
  optionItem: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 20, borderBottomWidth: 1 },
  optionText: { fontSize: 17, fontWeight: '600' },
  deleteCard: { marginTop: 8 },
  deleteButtonInner: { paddingVertical: 18, alignItems: 'center', justifyContent: 'center' },
  deleteText: { fontSize: 17, fontWeight: 'bold' },
});
