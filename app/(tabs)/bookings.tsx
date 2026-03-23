import React, { useState } from 'react';
import { 
  View, Text, ScrollView, TouchableOpacity, StyleSheet, 
  Dimensions, Image, Platform, StatusBar 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

export default function BookingsScreen() {
  const [activeTab, setActiveTab] = useState('Upcoming');

  // Placeholder for when you eventually have data
  const hasBookings = false; 

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <View style={styles.ambientGlow} />

      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Bookings</Text>
      </View>

      {/* --- SEGMENTED TAB CONTROL --- */}
      <View style={styles.tabContainer}>
        {['Upcoming', 'Past'].map((tab) => (
          <TouchableOpacity 
            key={tab} 
            onPress={() => setActiveTab(tab)}
            style={[styles.tab, activeTab === tab && styles.activeTab]}
          >
            <Text style={[styles.tabText, activeTab === tab && styles.activeTabText]}>
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {!hasBookings ? (
          /* --- PREMIUM EMPTY STATE --- */
          <View style={styles.emptyContainer}>
            <View style={styles.iconCircle}>
              <Ionicons name="calendar-outline" size={40} color="#22c55e" />
            </View>
            <Text style={styles.emptyTitle}>No {activeTab.toLowerCase()} games</Text>
            <Text style={styles.emptySub}>
              You haven't booked any turfs yet.{"\n"}Ready to hit the field?
            </Text>
            
            <TouchableOpacity style={styles.exploreBtn} activeOpacity={0.8}>
              <LinearGradient 
                colors={['#22c55e', '#16a34a']} 
                style={styles.gradientBtn}
              >
                <Text style={styles.exploreBtnText}>Find a Turf</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        ) : (
          /* --- BOOKING CARD EXAMPLE (For when you add data) --- */
          <TouchableOpacity style={styles.bookingCard}>
             {/* Card content would go here */}
          </TouchableOpacity>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  ambientGlow: {
    position: 'absolute', top: -50, left: -50, width: 250, height: 250,
    backgroundColor: '#166534', borderRadius: 125, opacity: 0.1,
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
    marginBottom: 20,
  },
  headerTitle: { color: '#fff', fontSize: 28, fontWeight: '800' },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#1c1c1e',
    marginHorizontal: 24,
    borderRadius: 16,
    padding: 4,
    marginBottom: 30,
    borderWidth: 1,
    borderColor: '#2c2c2e'
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 12,
  },
  activeTab: {
    backgroundColor: '#2c2c2e',
  },
  tabText: { color: '#8e8e93', fontWeight: '700', fontSize: 14 },
  activeTabText: { color: '#fff' },
  content: { flexGrow: 1, justifyContent: 'center', paddingBottom: 100 },
  emptyContainer: {
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  iconCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(34, 197, 94, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
    borderWidth: 1,
    borderColor: 'rgba(34, 197, 94, 0.2)'
  },
  emptyTitle: { color: '#fff', fontSize: 20, fontWeight: '800', marginBottom: 8 },
  emptySub: { color: '#8e8e93', fontSize: 15, textAlign: 'center', lineHeight: 22, marginBottom: 30 },
  exploreBtn: { width: '80%', height: 56, borderRadius: 18, overflow: 'hidden' },
  gradientBtn: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  exploreBtnText: { color: '#fff', fontSize: 16, fontWeight: '800' },
  bookingCard: {
    backgroundColor: '#1c1c1e',
    marginHorizontal: 24,
    borderRadius: 24,
    padding: 16,
    borderWidth: 1,
    borderColor: '#2c2c2e'
  }
});