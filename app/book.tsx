import { View, Text, TouchableOpacity } from 'react-native';
import { useState } from 'react';
import { router } from 'expo-router';

export default function BookScreen() {
  const [time, setTime] = useState('');
  const [players, setPlayers] = useState(10);

  const times = ['6-8 AM', '8-10 AM', '6-8 PM', '8-10 PM'];

  return (
    <View style={{ flex: 1, backgroundColor: '#F0EDE6', padding: 16 }}>
      <Text style={{ fontSize: 20, fontWeight: '700', marginTop: 40 }}>
        Select Time Slot
      </Text>

      {/* TIME SLOTS */}
      {times.map((t) => (
        <TouchableOpacity
          key={t}
          onPress={() => setTime(t)}
          style={{
            backgroundColor: time === t ? '#2D3B1F' : '#fff',
            padding: 12,
            borderRadius: 12,
            marginTop: 10,
          }}
        >
          <Text style={{ color: time === t ? '#fff' : '#000' }}>
            {t}
          </Text>
        </TouchableOpacity>
      ))}

      {/* PLAYERS */}
      <Text style={{ marginTop: 20, fontWeight: '600' }}>
        Players: {players}
      </Text>

      <View style={{ flexDirection: 'row', marginTop: 10 }}>
        <TouchableOpacity
          onPress={() => setPlayers(players - 1)}
          style={{ padding: 10, backgroundColor: '#ddd', marginRight: 10 }}
        >
          <Text>-</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => setPlayers(players + 1)}
          style={{ padding: 10, backgroundColor: '#ddd' }}
        >
          <Text>+</Text>
        </TouchableOpacity>
      </View>

      {/* CONTINUE */}
      <TouchableOpacity
        onPress={() => router.push('/payment')}
        style={{
          backgroundColor: '#2D3B1F',
          height: 55,
          borderRadius: 50,
          justifyContent: 'center',
          alignItems: 'center',
          marginTop: 30,
        }}
      >
        <Text style={{ color: '#fff' }}>Continue</Text>
      </TouchableOpacity>
    </View>
  );
}