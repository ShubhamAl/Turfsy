import React, { useState } from 'react';
import { 
  View, Text, ScrollView, TouchableOpacity, StyleSheet, 
  Dimensions, Image, StatusBar, Platform, TextInput, ImageBackground 
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

// Curated high-quality sports imagery
const IMAGES = {
  football: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=800&auto=format&fit=crop',
  stadium: 'https://images.unsplash.com/photo-1521537634581-0dced2fee2ef?q=80&w=800&auto=format&fit=crop',
  cricket: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?q=80&w=800&auto=format&fit=crop',
  turf: 'https://images.unsplash.com/photo-1459865264687-595d652de67e?q=80&w=800&auto=format&fit=crop',
};

export default function HomeScreen() {
  const [selectedCategory, setSelectedCategory] = useState('Football');
  const [search, setSearch] = useState('');

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      
      <View style={styles.topGlow} />

      <ScrollView 
        showsVerticalScrollIndicator={false} 
        contentContainerStyle={styles.scrollPadding}
      >
        
        {/* --- SECTION 1: HEADER --- */}
        <View style={styles.header}>
          <View>
            <Text style={styles.dateText}>SATURDAY, MARCH 21</Text>
            <View style={styles.locationRow}>
              <Ionicons name="location" size={18} color="#22c55e" />
              <Text style={styles.locationText}>Mumbai, MH</Text>
              <Ionicons name="chevron-down" size={14} color="#48484a" />
            </View>
          </View>
          <TouchableOpacity style={styles.profileCircle} activeOpacity={0.7}>
            <Image 
              source={{ uri: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=200&auto=format&fit=crop' }} 
              style={styles.avatar} 
            />
            <View style={styles.notifBadge} />
          </TouchableOpacity>
        </View>

        {/* --- SECTION 2: SEARCH --- */}
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color="#8e8e93" style={{ marginLeft: 16 }} />
          <TextInput 
            placeholder="Search premium turfs..." 
            placeholderTextColor="#48484a" 
            value={search}
            onChangeText={(text: string) => setSearch(text)}
            style={styles.searchInput} 
          />
        </View>

        {/* --- SECTION 3: CATEGORIES --- */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.catScroll}>
          {['Football', 'Cricket', 'Basketball', 'Tennis'].map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <TouchableOpacity 
                key={cat} 
                onPress={() => setSelectedCategory(cat)}
                style={[styles.catPill, isActive && styles.catPillActive]}
              >
                <Text style={[styles.catText, isActive && styles.catTextActive]}>{cat}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* --- SECTION 4: FEATURED BENTO --- */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Featured Grounds</Text>
          <TouchableOpacity><Text style={styles.seeAllText}>See all</Text></TouchableOpacity>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ paddingLeft: 24 }}>
          {[IMAGES.football, IMAGES.stadium].map((img, i) => (
            <TouchableOpacity 
              key={i} 
              style={styles.featuredCard} 
              onPress={() => router.push('/turf')}
              activeOpacity={0.9}
            >
              <ImageBackground source={{ uri: img }} style={StyleSheet.absoluteFill}>
                <LinearGradient 
                  colors={['transparent', 'rgba(0,0,0,0.9)']} 
                  style={styles.cardOverlay} 
                />
                <View style={styles.ratingBadge}>
                  <Ionicons name="star" size={10} color="#fbbf24" />
                  <Text style={styles.ratingText}>4.9</Text>
                </View>
                <View style={styles.cardInfo}>
                  <Text style={styles.cardTitle}>{i === 0 ? "Astro Park" : "Champions Arena"}</Text>
                  <Text style={styles.cardSub}>7.2 km • ₹1,200/hr</Text>
                </View>
              </ImageBackground>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* --- SECTION 5: NEARBY LIST --- */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Nearby You</Text>
        </View>

        {[IMAGES.cricket, IMAGES.turf, IMAGES.football].map((img, i) => (
          <TouchableOpacity key={i} style={styles.listItem} activeOpacity={0.8}>
            <Image source={{ uri: img }} style={styles.listImage} />
            <View style={styles.listMeta}>
              <Text style={styles.listTitle}>The Arena Turf {i + 1}</Text>
              <Text style={styles.listSub}>Chembur • 5 vs 5</Text>
            </View>
            <View style={styles.priceTag}>
               <Text style={styles.priceText}>₹900</Text>
            </View>
          </TouchableOpacity>
        ))}

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  topGlow: {
    position: 'absolute', top: -100, left: -50, width: 300, height: 300,
    backgroundColor: '#166534', borderRadius: 150, opacity: 0.15,
  },
  scrollPadding: { paddingBottom: 120 },
  header: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 24, marginTop: Platform.OS === 'android' ? 60 : 20, marginBottom: 30,
  },
  dateText: { color: '#48484a', fontSize: 10, fontWeight: '800', letterSpacing: 1.5 },
  locationRow: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
  locationText: { color: '#fff', fontSize: 20, fontWeight: '800', marginHorizontal: 6, letterSpacing: -0.5 },
  profileCircle: { width: 44, height: 44, borderRadius: 22, overflow: 'hidden', borderWidth: 1, borderColor: '#2c2c2e' },
  avatar: { width: '100%', height: '100%' },
  notifBadge: {
    position: 'absolute', top: 2, right: 2, width: 10, height: 10,
    backgroundColor: '#22c55e', borderRadius: 5, borderWidth: 2, borderColor: '#000'
  },
  searchContainer: { 
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#1c1c1e', 
    marginHorizontal: 24, borderRadius: 18, height: 56, borderWidth: 1, borderColor: '#2c2c2e' 
  },
  searchInput: { flex: 1, color: '#fff', paddingHorizontal: 15, fontSize: 15, fontWeight: '500' },
  catScroll: { marginTop: 20, paddingLeft: 24, marginBottom: 30 },
  catPill: { 
    paddingHorizontal: 22, paddingVertical: 10, borderRadius: 14, 
    backgroundColor: '#1c1c1e', marginRight: 10, borderWidth: 1, borderColor: '#2c2c2e' 
  },
  catPillActive: { backgroundColor: '#fff', borderColor: '#fff' },
  catText: { color: '#8e8e93', fontWeight: '700', fontSize: 13 },
  catTextActive: { color: '#000' },
  sectionHeader: { 
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', 
    paddingHorizontal: 24, marginTop: 10, marginBottom: 20 
  },
  sectionTitle: { color: '#fff', fontSize: 24, fontWeight: '800', letterSpacing: -0.8 },
  seeAllText: { color: '#22c55e', fontSize: 14, fontWeight: '700' },
  featuredCard: { 
    width: width * 0.75, height: 260, backgroundColor: '#1c1c1e', 
    borderRadius: 30, marginRight: 20, overflow: 'hidden', borderWidth: 1, borderColor: '#2c2c2e' 
  },
  cardOverlay: { ...StyleSheet.absoluteFillObject },
  ratingBadge: {
    position: 'absolute', top: 16, right: 16, backgroundColor: 'rgba(0,0,0,0.6)',
    flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 20
  },
  ratingText: { color: '#fff', fontSize: 11, fontWeight: '800', marginLeft: 4 },
  cardInfo: { position: 'absolute', bottom: 20, left: 24 },
  cardTitle: { color: '#fff', fontSize: 22, fontWeight: '800' },
  cardSub: { color: '#e5e7eb', fontSize: 14, marginTop: 4, fontWeight: '500' },
  listItem: {
    flexDirection: 'row', alignItems: 'center', marginHorizontal: 24,
    backgroundColor: '#1c1c1e', padding: 12, borderRadius: 24, marginBottom: 12,
    borderWidth: 1, borderColor: '#2c2c2e'
  },
  listImage: { width: 70, height: 70, borderRadius: 18, backgroundColor: '#2c2c2e' },
  listMeta: { flex: 1, marginLeft: 16 },
  listTitle: { color: '#fff', fontSize: 17, fontWeight: '700' },
  listSub: { color: '#8e8e93', fontSize: 14, marginTop: 2 },
  priceTag: { backgroundColor: '#000', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 12 },
  priceText: { color: '#22c55e', fontWeight: '800', fontSize: 12 }
});