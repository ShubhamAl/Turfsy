import { View, Text, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';

export default function ConfirmScreen() {
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: '#5C7A2E',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <Text style={{ color: '#fff', fontSize: 24 }}>
        Booking Confirmed 🎉
      </Text>

      <TouchableOpacity
        onPress={() => router.replace('/(tabs)')}
        style={{
          backgroundColor: '#fff',
          padding: 15,
          borderRadius: 50,
          marginTop: 20,
        }}
      >
        <Text>Go Home</Text>
      </TouchableOpacity>
    </View>
  );
}