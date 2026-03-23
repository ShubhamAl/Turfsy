import { View, Text, Image, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';

export default function TurfDetail() {
  return (
    <View style={{ flex: 1, backgroundColor: '#F0EDE6' }}>
      {/* IMAGE */}
      <Image
        source={{
          uri: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2',
        }}
        style={{ width: '100%', height: 250 }}
      />

      {/* INFO */}
      <View style={{ padding: 16 }}>
        <Text style={{ fontSize: 22, fontWeight: '700' }}>
          Midtown Goal Park
        </Text>

        <Text style={{ color: '#888', marginTop: 5 }}>
          📍 Mumbai · 4.5 km away
        </Text>

        <Text style={{ marginTop: 10 }}>⭐ 4.8</Text>

        <Text
          style={{
            color: '#5C7A2E',
            fontWeight: '700',
            fontSize: 18,
            marginTop: 10,
          }}
        >
          ₹800/hr
        </Text>
      </View>

      {/* BUTTON */}
      <TouchableOpacity
        onPress={() => router.push('/book')}
        style={{
          backgroundColor: '#2D3B1F',
          margin: 16,
          height: 55,
          borderRadius: 50,
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <Text style={{ color: '#fff', fontSize: 16 }}>
          Book Now
        </Text>
      </TouchableOpacity>
    </View>
  );
}