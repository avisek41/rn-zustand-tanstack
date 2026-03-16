import { RouteProp } from '@react-navigation/native';
import {
  NativeStackNavigationProp,
  NativeStackScreenProps,
} from '@react-navigation/native-stack';

export type AuthStackParams = {
  Login: undefined;
};

export type AuthNavigationProps<
  RouteName extends keyof AuthStackParams = keyof AuthStackParams,
> = NativeStackNavigationProp<AuthStackParams, RouteName>;

export type MainStackParams = {
  Home: undefined;
};

export type MainNavigationProps<
  RouteName extends keyof MainStackParams = keyof MainStackParams,
> = NativeStackNavigationProp<MainStackParams, RouteName>;

export type RootRouteProps<RouteName extends keyof AuthStackParams> = RouteProp<
  AuthStackParams,
  RouteName
>;
export type MainRouteProps<RouteName extends keyof MainStackParams> = RouteProp<
  MainStackParams,
  RouteName
>;

export type AuthScreenProps<RouteName extends keyof AuthStackParams> =
  NativeStackScreenProps<AuthStackParams, RouteName>;

export type MainScreenProps<RouteName extends keyof MainStackParams> =
  NativeStackScreenProps<MainStackParams, RouteName>;
