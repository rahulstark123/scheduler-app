import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal, Pressable, Dimensions } from 'react-native';
import { Tabs, useRouter } from 'expo-router';
import { Ionicons, MaterialCommunityIcons, Feather } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { Gesture, GestureDetector, GestureHandlerRootView } from 'react-native-gesture-handler';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withTiming, 
  Easing,
  runOnJS 
} from 'react-native-reanimated';
import { useTheme } from '../../context/ThemeContext';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

export default function TabLayout() {
  const router = useRouter();
  const [showMenu, setShowMenu] = useState(false);
  const insets = useSafeAreaInsets();
  const { isDark, colors } = useTheme();
  
  const overlayOpacity = useSharedValue(0);
  const translateY = useSharedValue(SCREEN_HEIGHT);

  const closeMenu = () => {
    overlayOpacity.value = withTiming(0, { duration: 200 });
    translateY.value = withTiming(SCREEN_HEIGHT, { 
      duration: 250, 
      easing: Easing.in(Easing.cubic) 
    }, () => {
      runOnJS(setShowMenu)(false);
    });
  };

  const openMenu = () => {
    setShowMenu(true);
    overlayOpacity.value = withTiming(1, { duration: 250 });
    translateY.value = withTiming(0, { 
      duration: 300, 
      easing: Easing.out(Easing.cubic) 
    });
  };

  const toggleMenu = () => {
    if (!showMenu) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      openMenu();
    } else {
      closeMenu();
    }
  };

  const gesture = Gesture.Pan()
    .onUpdate((event) => {
      if (event.translationY > 0) translateY.value = event.translationY;
    })
    .onEnd((event) => {
      if (event.translationY > 100 || event.velocityY > 500) runOnJS(closeMenu)();
      else translateY.value = withTiming(0, { duration: 200 });
    });

  const animatedOverlayStyle = useAnimatedStyle(() => ({
    opacity: overlayOpacity.value,
    backgroundColor: 'rgba(0,0,0,0.5)',
  }));

  const animatedSheetStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  const CustomTabButton = ({ children, onPress }: any) => (
    <TouchableOpacity style={styles.customTabContainer} onPress={onPress} activeOpacity={1}>
      <View style={[styles.integratedPlusIcon, { backgroundColor: colors.primary }]}>
        <Ionicons name="add" size={32} color={isDark ? '#000' : '#FFF'} />
      </View>
    </TouchableOpacity>
  );

  const ActionItem = ({ icon, label, iconType = 'Ionicons', onPress }: any) => {
    let IconComp: any = Ionicons;
    if (iconType === 'MaterialCommunityIcons') IconComp = MaterialCommunityIcons;
    if (iconType === 'Feather') IconComp = Feather;
    
    return (
      <TouchableOpacity 
        style={styles.menuItem}
        onPress={() => {
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            closeMenu();
            setTimeout(() => { if (onPress) onPress(); }, 300);
        }}
        activeOpacity={0.6}
      >
        <View style={styles.iconWrapper}>
           <IconComp name={icon} size={22} color={colors.text} />
        </View>
        <Text style={[styles.menuText, { color: colors.text }]}>{label}</Text>
      </TouchableOpacity>
    );
  };

  return (
    <GestureHandlerRootView style={[styles.flexOne, { backgroundColor: colors.background }]}>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: colors.text,
          tabBarInactiveTintColor: colors.textMuted,
          tabBarStyle: {
            borderTopWidth: 1,
            borderTopColor: colors.border,
            height: 60 + insets.bottom,
            backgroundColor: colors.card,
            paddingBottom: insets.bottom,
          },
          tabBarLabelStyle: { fontSize: 10, fontWeight: '600', marginBottom: 4 },
        }}
      >
        <Tabs.Screen name="index" options={{ title: 'Home', tabBarIcon: ({ color, size }) => <Ionicons name="home-outline" size={size} color={color} /> }} />
        <Tabs.Screen name="bookings" options={{ title: 'Bookings', tabBarIcon: ({ color, size }) => <Ionicons name="calendar-outline" size={size} color={color} /> }} />
        <Tabs.Screen name="_placeholder" options={{ title: '', tabBarButton: (props) => <CustomTabButton {...props} onPress={toggleMenu} /> }} />
        <Tabs.Screen name="contacts" options={{ title: 'Contacts', tabBarIcon: ({ color, size }) => <Ionicons name="people-outline" size={size} color={color} /> }} />
        <Tabs.Screen name="settings" options={{ title: 'Settings', tabBarIcon: ({ color, size }) => <Ionicons name="settings-outline" size={size} color={color} /> }} />
      </Tabs>

      <Modal visible={showMenu} transparent={true} animationType="none" onRequestClose={toggleMenu}>
        <View style={styles.modalRoot}>
          <Animated.View style={[styles.modalOverlay, animatedOverlayStyle]}>
             <Pressable style={styles.flexOne} onPress={toggleMenu} />
          </Animated.View>
          <GestureDetector gesture={gesture}>
            <Animated.View style={[styles.bottomSheet, animatedSheetStyle, { backgroundColor: colors.card, paddingBottom: insets.bottom + 40 }]}>
              <View style={[styles.sheetHandle, { backgroundColor: colors.textMuted }]} />
              <Text style={[styles.sheetTitle, { color: colors.text }]}>Quick actions</Text>
              <View style={styles.menuContainer}>
                <ActionItem icon="calendar-outline" label="Book meeting" onPress={() => router.push('/book-meeting-select')} />
                <ActionItem icon="card-outline" label="Create event type" onPress={() => router.push('/create-event-type')} />
                <ActionItem icon="list-outline" label="My Events" onPress={() => router.push('/my-events')} />
                <ActionItem icon="clock-outline" label="Create one off meeting" iconType="MaterialCommunityIcons" />
                <ActionItem icon="person-add-outline" label="Create new contact" />
                <ActionItem icon="time-outline" label="Manage availability" />
              </View>
            </Animated.View>
          </GestureDetector>
        </View>
      </Modal>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  flexOne: { flex: 1 },
  modalRoot: { flex: 1, justifyContent: 'flex-end' },
  modalOverlay: { ...StyleSheet.absoluteFillObject },
  customTabContainer: { flex: 0.15, height: '100%', justifyContent: 'center', alignItems: 'center' },
  integratedPlusIcon: { width: 44, height: 44, borderRadius: 22, justifyContent: 'center', alignItems: 'center', elevation: 2, marginTop: 4 },
  bottomSheet: { borderTopLeftRadius: 28, borderTopRightRadius: 28, paddingHorizontal: 20, paddingTop: 12 },
  sheetHandle: { width: 36, height: 4, borderRadius: 2, alignSelf: 'center', marginBottom: 20, opacity: 0.5 },
  sheetTitle: { fontSize: 20, fontWeight: 'bold', marginBottom: 28, textAlign: 'left' },
  menuContainer: { flexDirection: 'column', marginBottom: 24 },
  menuItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 14 },
  iconWrapper: { width: 32, alignItems: 'flex-start' },
  menuText: { fontSize: 16, marginLeft: 8, fontWeight: '500' },
});
