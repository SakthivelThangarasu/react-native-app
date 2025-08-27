import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, Alert } from "react-native";
import {useNavigation} from '@react-navigation/native';
import AntDesign from 'react-native-vector-icons/AntDesign';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';// Arrow icon
import { colors } from "../../Constants/colors";

export default function ActionMenu() {
  const [isVisible, setIsVisible] = useState(false);

  const navigation = useNavigation ();

    const handlePress = (action) => {
      setIsVisible(false);
      navigation.navigate('ViewTaskFormScreen', { action });
    };

  //   const handlePress = (action) => {
  //   try {
  //     switch(action) {
  //       case 'view':
  //         if (navigation && navigation.navigate) {
  //           navigation.navigate('ViewTaskFormScreen');
  //         } else {
  //           Alert.alert('Error', 'Navigation not available');
  //         }
  //         break;
  //       case 'edit':
  //         // Handle edit action
  //         break;
  //       case 'delete':
  //         // Handle delete action
  //         break;
  //       default:
  //         break;
  //     }
  //   } catch (error) {
  //     console.error('Navigation error:', error);
  //     Alert.alert('Error', 'Could not perform action');
  //   }
  // };

  const toggleMenu = () => {
    setIsVisible(prev => !prev);
  };

  return (
    <View>
      {/* Arrow icon button */}
      <TouchableOpacity style={styles.iconBtn} onPress={toggleMenu}>
        <MaterialCommunityIcons
          name={isVisible ? "menu-up" : "menu-down"}
          size={27}
          color={colors.purpleRed}
        />
      </TouchableOpacity>

      {/* Menu shown only when visible */}
      {isVisible && (
        <View style={styles.menu}>
          <TouchableOpacity onPress={() => handlePress('view')}><Text style={styles.action}> <FontAwesome name="eye" color={colors.purpleRed} size={15} />  View</Text></TouchableOpacity>
          <TouchableOpacity><Text style={styles.action}><MaterialIcons name="edit" color={colors.purpleRed} size={17} />  Edit</Text></TouchableOpacity>
          <TouchableOpacity><Text style={styles.action}><AntDesign name="delete" color={colors.purpleRed} size={17} />  Delete</Text></TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  iconBtn: {
    alignSelf: "flex-end",
    
  },
  menu: {
    width: 100,
    marginTop: 5,
    backgroundColor: colors.white,
    padding: 10,
    borderRadius: 8,
    elevation: 2,
    
  },
  action: {
    color: colors.black,
    fontWeight: "600",
    marginVertical: 5,
  },
});
