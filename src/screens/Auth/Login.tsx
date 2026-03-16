import React from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useLogin, useLoginMutation, useRegisterMutation } from '@hooks';
import { tokenStorage } from 'api';

const Login = () => {
  const login = useLogin();

  const { mutate: register, isPending, } = useRegisterMutation({
    onSuccess: (data) => {
      console.log("data",data);
      login();
    },
    onError: error => console.log(error),
  });


 const { mutate: loginFunction, isPending: isLoggingIn } = useLoginMutation({
    onSuccess: (data) => {
      console.log("login data",data);
      tokenStorage.setTokens({accessToken: data.accessToken, refreshToken: data.refreshToken});
      login();
    },
    onError: error => console.log(error),
  });

  const handleRegister = () => {
    if (isPending) return;

    register({
      name: 'John Doe',
      email: 'john.doe@example.com',
      password: 'password',
    });
  };

  const handleLogin = () => {
    if (isLoggingIn) return;
    loginFunction({
      email: 'john.doe@example.com',
      password: 'password',
    });
  };



  return (
    <View style={styles.container} testID="login-screen">
      <Text style={styles.title}>Hello, Builder 👋</Text>

      <Text style={styles.subtitle}>
        Your production-ready React Native foundation is up and running.
      </Text>

      {isPending ? (
        <ActivityIndicator size="large" color="#0000ff" />
      ) : (
        <TouchableOpacity
          onPress={handleLogin}
          style={styles.logoutButton}
          testID="login-button"
          activeOpacity={0.85}
        >
          <Text style={styles.logoutText}>Login</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

export default Login;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#111',
    textAlign: 'center',
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 16,
    lineHeight: 24,
    color: '#475467',
    textAlign: 'center',
    marginBottom: 20,
  },
  logoutButton: {
    marginTop: 18,
    backgroundColor: '#101828',
    borderRadius: 12,
    paddingHorizontal: 24,
    paddingVertical: 14,
    alignItems: 'center',
    width: '100%',
  },
  logoutText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
});
