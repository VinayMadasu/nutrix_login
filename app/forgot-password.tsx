import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function ForgotPassword() {
    const [email, setEmail] = useState('');
    const router = useRouter();

    const onSendCode = () => {
        const emailOk = /^\S+@\S+\.\S+$/.test(email);
        if (!emailOk) {
            Alert.alert('Invalid email', 'Please enter a valid email address.');
            return;
        }
        // No backend yet — just navigate and pass the email along.
        router.push({ pathname: './verify-otp', params: { email } });
    };

    return (
        <View style={s.wrap}>
            <Text style={s.title}>Forgot Password</Text>
            <Text style={s.p}>Enter your registered email to receive a code.</Text>

            <TextInput
                style={s.input}
                placeholder="you@example.com"
                keyboardType="email-address"
                autoCapitalize="none"
                value={email}
                onChangeText={setEmail}
            />

            <TouchableOpacity style={s.btn} onPress={onSendCode}>
                <Text style={s.btnText}>Send code</Text>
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
