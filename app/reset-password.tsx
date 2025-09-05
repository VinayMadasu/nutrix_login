import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function ResetPassword() {
  const { email } = useLocalSearchParams<{ email: string }>();
  const [p1, setP1] = useState('');
  const [p2, setP2] = useState('');
  const router = useRouter();

  const onSave = () => {
    if (p1.length < 8) {
      Alert.alert('Weak password', 'Use at least 8 characters.');
      return;
    }
    if (p1 !== p2) {
      Alert.alert('Mismatch', 'Passwords do not match.');
      return;
    }
    // No backend yet — pretend success and go to login
    Alert.alert('Success', 'Password updated (demo). You can log in now.');
    router.replace('/');
  };

  return (
    <View style={s.wrap}>
      <Text style={s.title}>Reset Password</Text>
      <Text style={s.p}>Set a new password for <Text style={{ fontWeight: '600' }}>{email}</Text>.</Text>

      <TextInput
        style={s.input}
        placeholder="New password"
        secureTextEntry
        value={p1}
        onChangeText={setP1}
      />
      <TextInput
        style={s.input}
        placeholder="Confirm password"
        secureTextEntry
        value={p2}
        onChangeText={setP2}
      />

      <TouchableOpacity style={s.btn} onPress={onSave}>
        <Text style={s.btnText}>Save password</Text>
      </TouchableOpacity>
    </View>
  );
}

const s = StyleSheet.create({
  wrap: { flex: 1, padding: 20, justifyContent: 'center', gap: 12 },
  title: { fontSize: 22, fontWeight: '600', textAlign: 'center', marginBottom: 6 },
  p: { fontSize: 14, textAlign: 'center', color: '#444', marginBottom: 6 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 10, padding: 12 },
  btn: { backgroundColor: '#111', padding: 14, borderRadius: 10, alignItems: 'center', marginTop: 4 },
  btnText: { color: '#fff', fontWeight: '600' }
});
