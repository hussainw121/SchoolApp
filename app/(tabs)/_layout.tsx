import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Tabs } from 'expo-router';
import React, { useState } from 'react';
import { View, Text, Switch, StyleSheet, useColorScheme } from 'react-native';
import { ThemeProvider, useTheme } from '../themes'; // Import theme context
import { NavigationContainer, DarkTheme, DefaultTheme } from '@react-navigation/native';

export default function TabLayout() {

  const scheme = useColorScheme(); // Automatically gets light/dark mode

  return (

      <Tabs screenOptions={{ tabBarActiveTintColor: 'blue' }}>
        
        {/* Home Tab */}
        <Tabs.Screen
          name="index"
          options={{
            title: 'Home',
            tabBarIcon: ({ color }) => <FontAwesome size={28} name="home" color={color} />,
            tabBarStyle: {
              backgroundColor: scheme === 'dark' ? '#111' : '#eee', // 
            },
            headerStyle: {
              backgroundColor: scheme === 'dark' ? '#000' : '#fff', // background of headerchosen based on dark/light mode
            },
            headerTintColor: scheme === 'dark' ? '#fff' : '#000', // Adjust header text color based on theme
          }}
        />

        {/* Profile Tab */}
        <Tabs.Screen
          name="profile"
          options={{
            title: 'Profile',
            tabBarIcon: ({ color }) => <FontAwesome size={28} name="list" color={color} />,
            tabBarStyle: {
              backgroundColor: scheme === 'dark' ? '#111' : '#eee',//styles the tab bar
            },
            headerStyle: {
              backgroundColor: scheme === 'dark' ? '#000' : '#fff',
            },
            headerTintColor: scheme === 'dark' ? '#fff' : '#000',
          }}
        />

        {/* Timer Tab */}
        <Tabs.Screen
          name="timer"
          options={{
            title: 'Timer',
            tabBarIcon: ({ color }) => <FontAwesome size={28} name="clock-o" color={color} />,
            tabBarStyle: {
              backgroundColor: scheme === 'dark' ? '#111' : '#eee',
            },
            headerStyle: {
              backgroundColor: scheme === 'dark' ? '#000' : '#fff',
            },
            headerTintColor: scheme === 'dark' ? '#fff' : '#000',
          }}
        />

        {/* To-Do Tab */}
        <Tabs.Screen
          name="to_do"
          options={{
            title: 'To Do',
            tabBarIcon: ({ color }) => <FontAwesome size={28} name="check" color={color} />,
            tabBarStyle: {
              backgroundColor: scheme === 'dark' ? '#111' : '#eee',
            },
            headerStyle: {
              backgroundColor: scheme === 'dark' ? '#000' : '#fff',
            },
            headerTintColor: scheme === 'dark' ? '#fff' : '#000',
          }}
        />

      </Tabs>
  );
}

const styles = StyleSheet.create({
  darkMode: {
    backgroundColor: '#333',
    flex: 1,
  },
  lightMode: {
    backgroundColor: '#fff',
    flex: 1,
  },
  toggleContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 10,
  },
  toggleText: {
    fontSize: 18,
    color: '#000', // Default text color (light mode)
  },
});
