import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  StyleSheet,
  Dimensions,
  Animated,
  ScrollView,
  TouchableWithoutFeedback,
  Keyboard,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

const { width, height } = Dimensions.get('window');

export default function PhoneScreen() {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [fadeAnim] = useState(new Animated.Value(0));
  const [slideAnim] = useState(new Animated.Value(20));

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 800, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 800, useNativeDriver: true }),
    ]).start();
  }, []);

  return (
    <View style={styles.container}>
      {/* Set status bar to light so it shows on black background */}
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      
      <View style={styles.bgGlow} />

      <SafeAreaView style={styles.safeArea}>
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={{ flex: 1 }}
          >
            <ScrollView 
              contentContainerStyle={styles.scrollContent}
              bounces={false}
              showsVerticalScrollIndicator={false}
            >
              {/* Header with extra top padding for Notch devices */}
              <View style={styles.nav}>
                <View style={styles.dot} />
                <Text style={styles.navTitle}>TURFSY</Text>
              </View>

              <Animated.View style={[styles.content, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
                <Text style={styles.mainHeading}>Elevate your{'\n'}game.</Text>
                <Text style={styles.subHeading}>
                  Join the elite community of athletes. Effortless booking for the finest turfs.
                </Text>

                <View style={styles.inputSection}>
                  <View style={styles.inputLabelRow}>
                    <Text style={styles.inputLabel}>MOBILE NUMBER</Text>
                    <Text style={styles.required}>INDIA +91</Text>
                  </View>
                  
                  <View style={styles.modernInputBox}>
                    <TextInput
                      placeholder="000 000 0000"
                      placeholderTextColor="#3a3a3c"
                      keyboardType="numeric"
                      maxLength={10}
                      value={phoneNumber}
                      onChangeText={setPhoneNumber}
                      style={styles.inputField}
                      selectionColor="#22c55e"
                    />
                    {phoneNumber.length === 10 && (
                      <Ionicons name="checkmark-circle" size={20} color="#22c55e" />
                    )}
                  </View>
                </View>
              </Animated.View>
            </ScrollView>

            {/* Action Area stays fixed above keyboard */}
            <View style={styles.actionArea}>
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => router.push('/auth/otp')}
                style={styles.primaryButton}
              >
                <Text style={styles.buttonText}>Continue</Text>
                <View style={styles.buttonIconCircle}>
                  <Ionicons name="chevron-forward" size={18} color="#000" />
                </View>
              </TouchableOpacity>

              <View style={styles.footer}>
                <Text style={styles.footerText}>
                  By continuing, you accept our <Text style={styles.boldWhite}>Privacy Policy</Text>
                </Text>
              </View>
            </View>
          </KeyboardAvoidingView>
        </TouchableWithoutFeedback>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  safeArea: {
    flex: 1,
  },
  bgGlow: {
    position: 'absolute',
    top: -height * 0.1,
    right: -width * 0.1,
    width: width * 0.7,
    height: width * 0.7,
    backgroundColor: '#166534',
    borderRadius: width,
    opacity: 0.1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 32,
    // Added significant top padding to clear status bars/notches
    paddingTop: Platform.OS === 'android' ? 50 : 20, 
  },
  nav: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 60,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#22c55e',
    marginRight: 10,
  },
  navTitle: {
    fontSize: 11,
    fontWeight: '800',
    color: '#fff',
    letterSpacing: 4,
  },
  content: {
    flex: 1,
  },
  mainHeading: {
    fontSize: 48,
    fontWeight: '800',
    color: '#fff',
    lineHeight: 52,
    letterSpacing: -2,
    marginBottom: 16,
  },
  subHeading: {
    fontSize: 17,
    color: '#8e8e93',
    lineHeight: 24,
    marginBottom: 44,
  },
  inputSection: {
    marginBottom: 20,
  },
  inputLabelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  inputLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: '#48484a',
    letterSpacing: 1.5,
  },
  required: {
    fontSize: 10,
    color: '#22c55e',
    fontWeight: '700',
  },
  modernInputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1c1c1e',
    height: 64,
    borderRadius: 16,
    paddingHorizontal: 18,
    borderWidth: 1,
    borderColor: '#2c2c2e',
  },
  inputField: {
    flex: 1,
    color: '#fff',
    fontSize: 20,
    fontWeight: '600',
    letterSpacing: 1.5,
  },
  actionArea: {
    paddingHorizontal: 32,
    paddingBottom: Platform.OS === 'ios' ? 20 : 40, // Proper clearance for home indicator
    backgroundColor: '#000',
  },
  primaryButton: {
    backgroundColor: '#fff',
    height: 64,
    borderRadius: 32,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#000',
    fontSize: 18,
    fontWeight: '700',
    marginRight: 10,
  },
  buttonIconCircle: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: '#f2f2f7',
    justifyContent: 'center',
    alignItems: 'center',
  },
  footer: {
    marginTop: 24,
    alignItems: 'center',
  },
  footerText: {
    color: '#48484a',
    fontSize: 12,
  },
  boldWhite: {
    color: '#8e8e93',
    fontWeight: '600',
  },
});