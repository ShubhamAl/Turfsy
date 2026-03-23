import { View, Text, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';

export default function PaymentScreen() {
  return (
    <View style={{ flex: 1, backgroundColor: '#111', padding: 16 }}>
      <Text style={{ color: '#fff', fontSize: 22, marginTop: 40 }}>
        Payment
      </Text>

      <Text style={{ color: '#aaa', marginTop: 10 }}>
        Total: ₹1600
      </Text>

      <TouchableOpacity
        onPress={() => router.push('/confirm')}
        style={{
          backgroundColor: '#5C7A2E',
          height: 55,
          borderRadius: 50,
          justifyContent: 'center',
          alignItems: 'center',
          marginTop: 30,
        }}
      >
        <Text style={{ color: '#fff' }}>Pay Now</Text>
      </TouchableOpacity>
    </View>
  );
}