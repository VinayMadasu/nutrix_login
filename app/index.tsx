import { Link } from 'expo-router';
import React, { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [pwd, setPwd] = useState('');

  return (
    <View style={s.wrap}>
      <Text style={s.h1}>Login</Text>

      <TextInput
        style={s.input}
        placeholder="Email"
        keyboardType="email-address"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        style={s.input}
        placeholder="Password"
        secureTextEntry
        value={pwd}
        onChangeText={setPwd}
      />

      <TouchableOpacity style={s.btn} onPress={() => Alert.alert('Demo', 'Login not implemented')}>
        <Text style={s.btnText}>Login</Text>
      </TouchableOpacity>

      <Link href="./forgot-password" style={s.link}>Forgot password?</Link>
    </View>
  );
}

const s = StyleSheet.create({
  wrap: { flex: 1, padding: 20, justifyContent: 'center', gap: 14 },
  h1: { fontSize: 24, fontWeight: '600', textAlign: 'center', marginBottom: 10 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 10, padding: 12 },
  btn: { backgroundColor: '#111', padding: 14, borderRadius: 10, alignItems: 'center' },
  btnText: { color: '#fff', fontWeight: '600' },
  link: { color: '#2563eb', textAlign: 'center', marginTop: 10 }
});
