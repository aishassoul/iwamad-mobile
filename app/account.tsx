import { useEffect, useState } from 'react';
import { Redirect } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useAuth } from '../src/context/AuthContext';
import { signOutUser } from '../src/lib/auth';
import { decodeTokenPayload } from '../src/lib/jwt';

export default function AccountScreen() {
  const { user, status } = useAuth();
  const [tokenMinutes, setTokenMinutes] = useState<number | null>(null);

  useEffect(() => {
    if (!user) return;

    user.getIdToken().then((token) => {
      const payload = decodeTokenPayload(token);
      setTokenMinutes(
        Math.round((payload.exp * 1000 - Date.now()) / 60000)
      );
    });
  }, [user]);

  if (status === 'loading') {
    return (
      <View style={styles.container}>
        <Text>Checking sign-in</Text>
      </View>
    );
  }

  if (!user) {
    return <Redirect href="/login" />;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.email}>Signed in as {user.email}</Text>
      <Text>
        {tokenMinutes === null
          ? 'Checking token...'
          : `Token expires in ${tokenMinutes} min`}
      </Text>
      <Pressable style={styles.button} onPress={() => signOutUser()}>
        <Text style={styles.buttonText}>Sign out</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    gap: 20,
    backgroundColor: '#fff',
  },
  email: {
    fontSize: 18,
    textAlign: 'center',
  },
  button: {
    minHeight: 44,
    minWidth: 140,
    borderRadius: 8,
    backgroundColor: '#2563eb',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 12,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
