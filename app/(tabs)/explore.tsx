import React, { useState } from 'react';
import { 
  View, Text, ScrollView, TouchableOpacity, StyleSheet, 
  Dimensions, Image, TextInput, Platform 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

const EXPLORE_IMAGES = [
  'https://images.unsplash.com/photo-1529900903142-1a5244f598c1?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1551958219-acbc608c6377?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1518605336397-90db35f5930d?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1556056504-5c7696c4c28d?q=80&w=800&auto=format&fit=crop',
];

export default function ExploreScreen() {
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState('Nearby');

  return (
    <View style={styles.container}>
      {/* Background Glow to maintain consistency with Home */}
      <View style={styles.ambientGlow} />

      <ScrollView 
        showsVerticalScrollIndicator={false} 
        contentContainerStyle={styles.scrollPadding}
      >
        {/* --- HEADER --- */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Find your next{"\n"}playing field</Text>
          <TouchableOpacity style={styles.filterButton}>
            <Ionicons name="options-outline" size={24} color="#fff" />
          </TouchableOpacity>
        </View>

        {/* --- MODERN SEARCH BAR --- */}
        <View style={styles.searchWrapper}>
          <Ionicons name="search" size={20} color="#636366" />
          <TextInput 
            placeholder="Search by area, sport, or turf name" 
            placeholderTextColor="#48484a" 
            value={search}
            onChangeText={setSearch}
            style={styles.searchInput}
          />
        </View>

        {/* --- PREMIUM HORIZONTAL FILTERS --- */}
        <View style={styles.filterSection}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {['Nearby', 'Top Rated', 'Budget', 'Premium', 'Indoor'].map((item) => {
              const isActive = activeFilter === item;
              return (
                <TouchableOpacity
                  key={item}
                  onPress={() => setActiveFilter(item)}
                  style={[styles.filterPill, isActive && styles.activePill]}
                >
                  <Text style={[styles.filterText, isActive && styles.activeFilterText]}>
                    {item}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        {/* --- EXPLORE LIST (REPLACING PLAIN TURFCARD) --- */}
        <View style={styles.listContainer}>
          {EXPLORE_IMAGES.map((img, index) => (
            <TouchableOpacity key={index} style={styles.exploreCard} activeOpacity={0.9}>
              <Image source={{ uri: img }} style={styles.cardImage} />
              
              <LinearGradient 
                colors={['transparent', 'rgba(0,0,0,0.9)']} 
                style={styles.cardOverlay}
              />

              <View style={styles.cardBadge}>
                <Text style={styles.badgeText}>OPEN</Text>
              </View>

              <View style={styles.cardDetails}>
                <View style={styles.titleRow}>
                  <Text style={styles.turfName}>Urban Sports Arena {index + 1}</Text>
                  <View style={styles.ratingBox}>
                    <Ionicons name="star" size={12} color="#fbbf24" />
                    <Text style={styles.ratingText}>4.{8 + index}</Text>
                  </View>
                </View>
                <Text style={styles.turfLocation}>Borivali East • Football, Cricket</Text>
                <View style={styles.footerRow}>
                  <Text style={styles.priceText}>₹1,000<Text style={styles.perHr}>/hr</Text></Text>
                  <View style={styles.bookNowBtn}>
                    <Text style={styles.bookNowText}>Book Now</Text>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  ambientGlow: {
    position: 'absolute', top: -50, right: -50, width: 250, height: 250,
    backgroundColor: '#166534', borderRadius: 125, opacity: 0.1,
  },
  scrollPadding: { paddingBottom: 100, paddingTop: Platform.OS === 'ios' ? 60 : 40 },
  header: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 24, marginBottom: 24,
  },
  headerTitle: { color: '#fff', fontSize: 28, fontWeight: '800', letterSpacing: -1 },
  filterButton: { 
    width: 48, height: 48, borderRadius: 16, backgroundColor: '#1c1c1e', 
    justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: '#2c2c2e' 
  },
  searchWrapper: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#1c1c1e',
    marginHorizontal: 24, paddingHorizontal: 16, height: 56, borderRadius: 18,
    borderWidth: 1, borderColor: '#2c2c2e', marginBottom: 20
  },
  searchInput: { flex: 1, color: '#fff', marginLeft: 12, fontSize: 15, fontWeight: '500' },
  filterSection: { marginBottom: 24, paddingLeft: 24 },
  filterPill: {
    paddingHorizontal: 20, paddingVertical: 10, borderRadius: 12,
    backgroundColor: '#000', marginRight: 10, borderWidth: 1, borderColor: '#2c2c2e'
  },
  activePill: { backgroundColor: '#fff', borderColor: '#fff' },
  filterText: { color: '#8e8e93', fontWeight: '700', fontSize: 13 },
  activeFilterText: { color: '#000' },
  listContainer: { paddingHorizontal: 24 },
  exploreCard: {
    width: '100%', height: 240, borderRadius: 28, overflow: 'hidden',
    marginBottom: 20, backgroundColor: '#1c1c1e', borderWidth: 1, borderColor: '#2c2c2e'
  },
  cardImage: { ...StyleSheet.absoluteFillObject },
  cardOverlay: { ...StyleSheet.absoluteFillObject },
  cardBadge: {
    position: 'absolute', top: 16, left: 16, backgroundColor: '#22c55e',
    paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8
  },
  badgeText: { color: '#fff', fontSize: 10, fontWeight: '900' },
  cardDetails: { position: 'absolute', bottom: 16, left: 16, right: 16 },
  titleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  turfName: { color: '#fff', fontSize: 18, fontWeight: '800' },
  ratingBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.1)', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 6 },
  ratingText: { color: '#fff', fontSize: 12, fontWeight: '700', marginLeft: 4 },
  turfLocation: { color: '#8e8e93', fontSize: 13, marginTop: 4 },
  footerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 12 },
  priceText: { color: '#fff', fontSize: 18, fontWeight: '800' },
  perHr: { color: '#8e8e93', fontSize: 12, fontWeight: '400' },
  bookNowBtn: { backgroundColor: '#fff', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 12 },
  bookNowText: { color: '#000', fontWeight: '800', fontSize: 13 }
});