import React from 'react';
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useGetUserByIdQuery, useLogout } from '@hooks';
import { tokenStorage } from '../../api';

const Home = () => {
  const logout = useLogout();
  const {
    data: userResponse,
    isPending: isUserLoading,
    isError: isUserError,
    error: userError,
  } = useGetUserByIdQuery();

  const user = userResponse?.user ?? userResponse;

  return (
    <SafeAreaView style={styles.container} testID="home-screen">
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Welcome back 👋</Text>
        <Text style={styles.subtitle}>
          Your production-ready React Native foundation is live.
        </Text>

        <View style={styles.userCard}>
          <Text style={styles.userCardTitle}>Get User By Id</Text>

          {isUserLoading ? (
            <ActivityIndicator size="small" color="#1d4ed8" />
          ) : null}

          {isUserError ? (
            <Text style={styles.userErrorText}>
              Failed to fetch user: {userError?.message}
            </Text>
          ) : null}

          {!isUserLoading && !isUserError ? (
            <>
              <Text style={styles.userText}>ID: {user?._id ?? '--'}</Text>
              <Text style={styles.userText}>Name: {user?.name ?? '--'}</Text>
              <Text style={styles.userText}>Email: {user?.email ?? '--'}</Text>
            </>
          ) : null}
        </View>

        <TouchableOpacity
          onPress={() => {
            tokenStorage.clearTokens();
            logout();
          }}
          style={styles.logoutButton}
          testID="logout-button"
          activeOpacity={0.85}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f7f9fc',
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 24,
  },
  title: {
    fontSize: 30,
    fontWeight: '800',
    color: '#0f172a',
    textAlign: 'center',
    marginTop: 8,
  },
  subtitle: {
    fontSize: 15,
    lineHeight: 22,
    color: '#475467',
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 18,
  },
  userCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#d0d5dd',
    padding: 14,
    marginBottom: 16,
  },
  userCardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#101828',
    marginBottom: 8,
  },
  userText: {
    fontSize: 14,
    color: '#344054',
    marginBottom: 4,
  },
  userErrorText: {
    fontSize: 13,
    color: '#b42318',
  },
  logoutButton: {
    marginTop: 18,
    backgroundColor: '#101828',
    borderRadius: 12,
    paddingHorizontal: 24,
    paddingVertical: 14,
    alignItems: 'center',
  },
  logoutText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
});