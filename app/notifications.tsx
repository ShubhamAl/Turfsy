import { View, Text, ScrollView } from 'react-native';

export default function NotificationsScreen() {
  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: '#F0EDE6', padding: 16 }}
    >
      <Text style={{ fontSize: 22, fontWeight: '700', marginTop: 40 }}>
        Notifications
      </Text>

      {/* Example notifications */}
      {[1, 2, 3].map((item) => (
        <View
          key={item}
          style={{
            backgroundColor: '#fff',
            padding: 15,
            borderRadius: 16,
            marginTop: 15,
            elevation: 2,
          }}
        >
          <Text style={{ fontWeight: '600' }}>
            Booking Confirmed 🎉
          </Text>

          <Text style={{ color: '#888', fontSize: 12 }}>
            Your slot is booked successfully.
          </Text>
        </View>
      ))}
    </ScrollView>
  );
}