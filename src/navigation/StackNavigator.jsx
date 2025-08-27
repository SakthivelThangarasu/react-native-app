import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

import TaskOverViewScreen from '.././Screens/TaskOverViewScreens/TaskOverViewScreen';
import TaskFormScreen from '.././Screens/TaskOverViewScreens/TaskFormScreen';
import ViewTaskFormScreen from '.././Screens/TaskOverViewScreens/ViewTaskFormScreen';
import LoginScreen from '../Screens/LoginScreen';

import {colors} from '../Constants/colors';

export default function StackNavigator () {
    const Stack = createNativeStackNavigator ();
  return (
    <Stack.Navigator initialRouteName="Login">
      <Stack.Screen name="Login" component={LoginScreen} options={{headerShown: false}} />
      <Stack.Screen
        name="TaskOverViewScreen"
        component={TaskOverViewScreen}
        options={{
          headerShown: false,
          title: 'Task Overviews',
          headerStyle: {
            backgroundColor: colors.purpleRed,
            elevation: 5,
            shadowOpacity: 0,
          },
          headerTitleAlign: 'center',
          headerTintColor: colors.white, // Back button and title color (white)
          headerTitleStyle: {
            color: colors.white, // Title text color
            fontSize: 18, // Font size
            fontWeight: 'bold', // Font weight
          },
        }}
      />
      <Stack.Screen
        name="TaskFormScreen"
        component={TaskFormScreen}
        options={{
          headerShown: true,
          title: 'Task Add',
          headerStyle: {
            backgroundColor: colors.purpleRed,
            elevation: 5,
            shadowOpacity: 0,
          },
          headerTitleAlign: 'center',
          headerTintColor: colors.white, // Back button and title color (white)
          headerTitleStyle: {
            color: colors.white, // Title text color
            fontSize: 18, // Font size
            fontWeight: 'bold', // Font weight
          },
        }}
      />
      <Stack.Screen
        name="ViewTaskFormScreen"
        component={ViewTaskFormScreen}
        options={{
          headerShown: true,
          title: 'Task View',
          headerStyle: {
            backgroundColor: colors.purpleRed,
            elevation: 5,
            shadowOpacity: 0,
          },
          headerTitleAlign: 'center',
          headerTintColor: colors.white, // Back button and title color (white)
          headerTitleStyle: {
            color: colors.white, // Title text color
            fontSize: 18, // Font size
            fontWeight: 'bold', // Font weight
          },
        }}
      />
    </Stack.Navigator>
  );
}







