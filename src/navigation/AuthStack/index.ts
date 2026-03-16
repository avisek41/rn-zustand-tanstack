import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Auth } from '../../screens';
import React from 'react';
import { AuthStackParams } from '../../types';
import { Routes } from '../NavigationUtilis';

export type RootStackParamList = {
  Auth: undefined;
  Main: undefined;
};
const Stack = createNativeStackNavigator<AuthStackParams>();

const AuthStack = () => {
  return React.createElement(
    Stack.Navigator,
    {
      screenOptions: { headerShown: false },
      children: React.createElement(Stack.Screen, {
        name: Routes.Login,
        component: Auth.Login,
      }),
    },
  );
};

export default AuthStack;
