// navigation/AppNavigator.jsx

// import 'react-native-gesture-handler';
import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import StackNavigator from '../navigation/StackNavigator';
import {SafeAreaView} from 'react-native-safe-area-context';
import {StatusBar} from 'react-native';

export default function AppNavigator () {
  return (
    <SafeAreaView style={{flex: 1}}>
    <StatusBar barStyle="light-content" />
      <NavigationContainer>
        <StackNavigator />
      </NavigationContainer>
    </SafeAreaView>
  );
}







