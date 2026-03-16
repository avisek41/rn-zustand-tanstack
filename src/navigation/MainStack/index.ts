import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Main } from '@screens';
import React from 'react';
import { MainStackParams } from '../../types';
import { Routes } from '../NavigationUtilis';

const Stack = createNativeStackNavigator<MainStackParams>();

const MainStack = () => {
  return React.createElement(
    Stack.Navigator,
    {
      screenOptions: { headerShown: false },
      children: React.createElement(Stack.Screen, {
        name: Routes.Home,
        component: Main.Home,
      }),
    },
  );
};

export default MainStack;
