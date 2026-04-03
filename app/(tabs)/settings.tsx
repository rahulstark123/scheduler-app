import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { Alert, Clipboard, Linking, ScrollView, Share, StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../../context/ThemeContext';

export default function SettingsMainScreen() {
  const router = useRouter();
  const { isDark, toggleTheme, colors } = useTheme();

  const userData = {
    name: 'Rahul Raj',
    email: 'rahulraj9835045@gmail.com',
    orgName: 'Khelbabu',
    profileUrl: 'ansh.app/rahulraj'
  };

  const handleCopy = () => {
    Clipboard.setString(`https://${userData.profileUrl}`);
    Alert.alert("Copied", "Profile link copied to clipboard!");
  };

  const handleShare = async () => {
    try {
      await Share.share({ message: `Book a meeting with me: ${userData.profileUrl}` });
    } catch (error) { }
  };

  const MenuItem = ({ icon, label, onPress, color = colors.text, showChevron = true, rightElement = null }: any) => (
    <TouchableOpacity
      style={[styles.menuItem, { borderBottomColor: colors.border }]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.menuItemLeft}>
        <View style={[styles.iconBox, { backgroundColor: colors.surface }]}>
          <Ionicons name={icon} size={20} color={color === colors.text ? colors.text : color} />
        </View>
        <Text style={[styles.menuItemText, { color: color === colors.text ? colors.text : color }]}>{label}</Text>
      </View>
      {rightElement ? rightElement : (showChevron && <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />)}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={[styles.headerTitle, { color: colors.text }]}>Settings</Text>
        </View>

        {/* PROFILE CARD */}
        <View style={[styles.profileCard, { borderColor: colors.border, backgroundColor: colors.card }]}>
          <View style={styles.avatarRow}>
            <View style={[styles.avatar, { backgroundColor: colors.primary }]}>
              <Text style={[styles.avatarText, { color: isDark ? '#000' : '#FFF' }]}>R</Text>
            </View>
            <View style={styles.userInfo}>
              <Text style={[styles.userName, { color: colors.text }]}>{userData.name}</Text>
              <Text style={[styles.userEmail, { color: colors.textSecondary }]}>{userData.email}</Text>
              <Text style={[styles.orgText, { color: colors.text }]}>
                <Text style={[styles.orgLabel, { color: colors.textMuted }]}>Org:</Text> {userData.orgName}
              </Text>
            </View>
          </View>
          <View style={styles.actionRow}>
            <TouchableOpacity style={[styles.primaryBtn, { backgroundColor: colors.primary }]} onPress={handleCopy}>
              <Ionicons name="copy-outline" size={18} color={isDark ? '#000' : '#FFF'} />
              <Text style={[styles.primaryBtnText, { color: isDark ? '#000' : '#FFF' }]}>Copy Link</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.outlineBtn, { borderColor: colors.border }]} onPress={handleShare}>
              <Ionicons name="share-social-outline" size={18} color={colors.text} />
              <Text style={[styles.outlineBtnText, { color: colors.text }]}>Share</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* ACCOUNT SETTINGS */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>ACCOUNT & PREFERENCES</Text>
        </View>
        <View style={[styles.menuContainer, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <MenuItem
            icon="person-outline"
            label="Edit Profile"
            onPress={() => router.push('/edit-profile')}
          />
          <MenuItem
            icon="business-outline"
            label="Business Info"
          />
          <MenuItem
            icon={isDark ? "moon" : "sunny"}
            label="Dark Mode"
            showChevron={false}
            rightElement={
              <Switch
                value={isDark}
                onValueChange={toggleTheme}
                trackColor={{ false: '#DDD', true: '#555' }}
                thumbColor={isDark ? colors.primary : '#FFF'}
              />
            }
          />
        </View>

        {/* SUPPORT & LEGAL */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>SUPPORT & LEGAL</Text>
        </View>
        <View style={[styles.menuContainer, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <MenuItem
            icon="star-outline"
            label="Rate us"
            onPress={() => Alert.alert("Rate us", "Redirecting to App Store...")}
          />
          <MenuItem
            icon="chatbubble-outline"
            label="Feedback"
            onPress={() => Alert.alert("Feedback", "Our team will reach out to you shortly.")}
          />
          <MenuItem
            icon="shield-checkmark-outline"
            label="Privacy Policy"
            onPress={() => Linking.openURL('https://ansh.app/privacy')}
          />
          <MenuItem
            icon="document-text-outline"
            label="Terms & Conditions"
            onPress={() => Linking.openURL('https://ansh.app/terms')}
          />
        </View>

        {/* SIGN OUT */}
        <TouchableOpacity
          style={[styles.signOutBtn, { borderColor: isDark ? colors.border : '#FFEBEB' }]}
          onPress={() => router.replace('/auth')}
        >
          <Ionicons name="log-out-outline" size={20} color={colors.danger} />
          <Text style={[styles.signOutText, { color: colors.danger }]}>Sign Out</Text>
        </TouchableOpacity>

        <Text style={[styles.versionText, { color: colors.textMuted }]}>Version 1.0.01 (Ansh Bookings) Beta Test</Text>
        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  container: { paddingHorizontal: 20, paddingTop: 10, paddingBottom: 40 },
  header: { marginBottom: 24 },
  headerTitle: { fontSize: 24, fontWeight: 'bold' },
  profileCard: { borderWidth: 1, borderRadius: 20, padding: 20, marginBottom: 30 },
  avatarRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  avatar: { width: 64, height: 64, borderRadius: 32, justifyContent: 'center', alignItems: 'center' },
  avatarText: { fontSize: 24, fontWeight: 'bold' },
  userInfo: { marginLeft: 16, flex: 1 },
  userName: { fontSize: 18, fontWeight: '700' },
  userEmail: { fontSize: 13, marginTop: 2 },
  orgText: { fontSize: 13, marginTop: 4 },
  orgLabel: { fontWeight: '500' },
  actionRow: { flexDirection: 'row', gap: 12 },
  primaryBtn: { flex: 1, height: 48, borderRadius: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  primaryBtnText: { fontSize: 15, fontWeight: 'bold' },
  outlineBtn: { flex: 1, height: 48, borderWidth: 1, borderRadius: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  outlineBtnText: { fontSize: 15, fontWeight: '600' },
  sectionHeader: { marginHorizontal: 4, marginBottom: 10, marginTop: 10 },
  sectionLabel: { fontSize: 11, fontWeight: 'bold', letterSpacing: 1 },
  menuContainer: { borderRadius: 16, borderWidth: 1, paddingHorizontal: 16, overflow: 'hidden', marginBottom: 24 },
  menuItem: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 18, borderBottomWidth: 1 },
  menuItemLeft: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  iconBox: { width: 36, height: 36, borderRadius: 10, justifyContent: 'center', alignItems: 'center' },
  menuItemText: { fontSize: 15, fontWeight: '600' },
  signOutBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', height: 56, borderRadius: 16, borderWidth: 1, gap: 10, marginTop: 10 },
  signOutText: { fontSize: 16, fontWeight: 'bold' },
  versionText: { textAlign: 'center', fontSize: 12, marginTop: 30 }
});
