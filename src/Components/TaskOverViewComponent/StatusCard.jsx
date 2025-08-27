// components/StatusCard.js
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Feather from 'react-native-vector-icons/Feather';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import SimpleLineIcons from 'react-native-vector-icons/SimpleLineIcons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Fontisto from 'react-native-vector-icons/Fontisto';
import Octicons from 'react-native-vector-icons/Octicons';
import Foundation from 'react-native-vector-icons/Foundation';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { colors } from '../../Constants/colors';

export default function StatusCard({ value, label, color, icon, gradientColors, iconLib }) {
  const IconLib = iconLib === 'material' ? MaterialCommunityIcons
               : iconLib === 'simple' ? SimpleLineIcons
               : iconLib === 'materialicons' ? MaterialIcons
               : iconLib === 'octicons' ? Octicons
               : iconLib === 'fontawesome' ? FontAwesome
               : iconLib === 'fontisto' ? Fontisto
               : iconLib === 'ionicons' ? Ionicons
               : Feather;

  return (
    <View style={[styles.card, { backgroundColor: color.bg }]}>
      <LinearGradient colors={gradientColors} style={styles.iconBubble}>
        <IconLib name={icon} size={30} color="#fff" />
      </LinearGradient>
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '47%',
    paddingVertical: 24,
    paddingHorizontal: 10,
    borderRadius: 12,
    marginBottom: 30,
    alignItems: 'self-start',
    position: 'relative',
    shadowColor: colors.shadowColor,
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 5,
  },
  iconBubble: {
    position: 'absolute',
    width: 40,
    height: 40, 
    top: -15,
    right: 13,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 5,
  },
  label: {
    marginTop: 20,
    fontSize: 14,
    fontWeight: '700',
    color: colors.black,
  },
  value: {
    fontSize: 22,
    fontWeight: 'bold',
    color: colors.black,
  },
});
