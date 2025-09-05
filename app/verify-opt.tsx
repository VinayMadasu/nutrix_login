import type { Href } from 'expo-router';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
export default function VerifyOtp() {
    const { email } = useLocalSearchParams<{ email: string }>();
    const [otp, setOtp] = useState('');
    const router = useRouter();

    const onVerify = () => {
        if (otp.length !== 6) {
            Alert.alert('Invalid code', 'Please enter the 6-digit code.');
            return;
        }
        // No backend yet — just go forward and pass email + otp
        router.push(
            (`/reset-password?email=${encodeURIComponent(String(email))}&otp=${encodeURIComponent(String(otp))}`) as Href
        );
    };

    return (
        <View style={s.wrap}>
            <Text style={s.title}>Verify Code</Text>
            <Text style={s.p}>We sent a 6-digit code to <Text style={{ fontWeight: '600' }}>{email}</Text>.</Text>

            <TextInput
                style={s.input}
                placeholder="Enter 6-digit code"
                keyboardType="number-pad"
                value={otp}
                onChangeText={setOtp}
                maxLength={6}
            />

            <TouchableOpacity style={s.btn} onPress={onVerify}>
                <Text style={s.btnText}>Verify</Text>
            </TouchableOpacity>
        </View>
    );
}

const s = StyleSheet.create({
    wrap: { flex: 1, padding: 20, justifyContent: 'center', gap: 12 },
    title: { fontSize: 22, fontWeight: '600', textAlign: 'center', marginBottom: 6 },
    p: { fontSize: 14, textAlign: 'center', color: '#444', marginBottom: 6 },
    input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 10, padding: 12, textAlign: 'center', letterSpacing: 6 },
    btn: { backgroundColor: '#111', padding: 14, borderRadius: 10, alignItems: 'center', marginTop: 4 },
    btnText: { color: '#fff', fontWeight: '600' }
});
