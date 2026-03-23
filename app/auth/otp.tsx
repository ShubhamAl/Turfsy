import React, { useState, useRef, useEffect } from 'react';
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
  NativeSyntheticEvent,
  TextInputKeyPressEventData,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

export default function OtpScreen() {
  const [otp, setOtp] = useState(['', '', '', '']);
  const [focusedIndex, setFocusedIndex] = useState(0);
  
  // Ref for animation
  const fadeAnim = useRef(new Animated.Value(0)).current;

  // Refs for inputs
  const inputRefs = useRef<Array<TextInput | null>>([null, null, null, null]);

  useEffect(() => {
    Animated.timing(fadeAnim, { toValue: 1, duration: 800, useNativeDriver: true }).start();
    // Smooth delay for initial focus to prevent keyboard glitching
    const timer = setTimeout(() => inputRefs.current[0]?.focus(), 600);
    return () => clearTimeout(timer);
  }, []);

  const handleTextChange = (text: string, index: number) => {
    // 1. Only allow the last character typed (prevents double entry)
    const lastChar = text.slice(-1).replace(/[^0-9]/g, '');
    
    const newOtp = [...otp];
    newOtp[index] = lastChar;
    setOtp(newOtp);

    // 2. Only move forward if we actually typed a number
    if (lastChar && index < 3) {
      // Use requestAnimationFrame to ensure state is committed before focusing
      requestAnimationFrame(() => {
        inputRefs.current[index + 1]?.focus();
      });
    }
  };

  const handleKeyPress = (e: NativeSyntheticEvent<TextInputKeyPressEventData>, index: number) => {
    // 3. Robust backspace logic
    if (e.nativeEvent.key === 'Backspace') {
      if (otp[index] === '' && index > 0) {
        const newOtp = [...otp];
        newOtp[index - 1] = '';
        setOtp(newOtp);
        inputRefs.current[index - 1]?.focus();
      }
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      
      <SafeAreaView style={styles.safeArea}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.inner}
        >
          <View style={styles.navHeader}>
            <TouchableOpacity onPress={() => router.back()} style={styles.backCircle}>
              <Ionicons name="chevron-back" size={22} color="#fff" />
            </TouchableOpacity>
            <Text style={styles.navTitle}>SECURE ACCESS</Text>
            <View style={{ width: 44 }} />
          </View>

          <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
            <Text style={styles.title}>Verify it's you.</Text>
            <Text style={styles.subtitle}>Enter the code sent to your mobile device.</Text>

            <View style={styles.otpWrapper}>
              {otp.map((digit, index) => (
                <View 
                  key={index} 
                  style={[
                    styles.inputBox,
                    focusedIndex === index ? styles.inputBoxFocused : 
                    digit !== '' ? styles.inputBoxActive : styles.inputBoxInactive
                  ]}
                >
                  <TextInput
                    ref={(ref) => (inputRefs.current[index] = ref)}
                    keyboardType="number-pad"
                    maxLength={1} // Strict limit
                    value={digit}
                    selectionColor="#22c55e"
                    style={styles.inputText}
                    onFocus={() => setFocusedIndex(index)}
                    onChangeText={(text) => handleTextChange(text, index)}
                    onKeyPress={(e) => handleKeyPress(e, index)}
                    textAlign="center"
                    autoComplete="one-time-code"
                    // Important for Android performance
                    importantForAutofill="yes"
                    selectTextOnFocus={true} 
                  />
                </View>
              ))}
            </View>

            <View style={styles.resendWrapper}>
              <Text style={styles.resendText}>Didn't receive code?</Text>
              <TouchableOpacity><Text style={styles.resendLink}>Resend</Text></TouchableOpacity>
            </View>
          </Animated.View>

          <View style={styles.actionArea}>
            <TouchableOpacity
              onPress={() => router.replace('/(tabs)')}
              activeOpacity={0.8}
              style={styles.primaryButton}
            >
              <Text style={styles.buttonText}>Verify Access</Text>
              <View style={styles.buttonIconCircle}>
                <Ionicons name="shield-checkmark" size={16} color="#000" />
              </View>
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  safeArea: { flex: 1 },
  inner: { flex: 1, paddingHorizontal: 32 },
  navHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: Platform.OS === 'android' ? 45 : 10,
    marginBottom: 50,
  },
  backCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#1c1c1e',
    justifyContent: 'center',
    alignItems: 'center',
  },
  navTitle: { fontSize: 10, fontWeight: '800', color: '#48484a', letterSpacing: 3 },
  content: { flex: 1 },
  title: { fontSize: 40, fontWeight: '800', color: '#fff', letterSpacing: -1.5, marginBottom: 12 },
  subtitle: { fontSize: 16, color: '#8e8e93', lineHeight: 24, marginBottom: 48 },
  otpWrapper: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 32 },
  inputBox: {
    width: width * 0.17,
    height: 70,
    backgroundColor: '#1c1c1e',
    borderRadius: 16,
    borderWidth: 1.5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  inputBoxFocused: { borderColor: '#22c55e', backgroundColor: '#000' },
  inputBoxActive: { borderColor: '#2c2c2e' },
  inputBoxInactive: { borderColor: '#2c2c2e' },
  inputText: {
    fontSize: 28,
    fontWeight: '700',
    color: '#fff',
    width: '100%',
    height: '100%',
    textAlignVertical: 'center',
  },
  resendWrapper: { flexDirection: 'row', alignItems: 'center' },
  resendText: { color: '#48484a', fontSize: 14, marginRight: 8 },
  resendLink: { color: '#22c55e', fontWeight: '700', fontSize: 14 },
  actionArea: { paddingBottom: Platform.OS === 'ios' ? 20 : 40 },
  primaryButton: {
    backgroundColor: '#fff',
    height: 64,
    borderRadius: 32,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: { color: '#000', fontSize: 18, fontWeight: '700', marginRight: 12 },
  buttonIconCircle: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: '#f2f2f7',
    justifyContent: 'center',
    alignItems: 'center',
  },
});