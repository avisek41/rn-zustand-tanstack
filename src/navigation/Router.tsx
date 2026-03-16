import React, { useEffect, useState } from 'react';
import Splash from '../screens/Splash';
import AuthStack from './AuthStack';
import MainStack from './MainStack';
import { tokenStorage } from '../api';
import { useAuthStore } from 'store';

const Routes = () => {
  const isLoggedIn = useAuthStore(state => state.isLoggedIn);
  const hasRefreshToken = tokenStorage.hasRefreshToken();
  useEffect(() => {
    if(hasRefreshToken) {
      useAuthStore.getState().login()
    }
  }, [hasRefreshToken]);



  return isLoggedIn ? <MainStack /> : <AuthStack />;
};

export default Routes;
