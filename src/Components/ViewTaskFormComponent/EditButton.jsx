import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

const EditButton = ({ onPress }) => (
  <TouchableOpacity style={styles.button} onPress={onPress}>
    <Text style={styles.text}>EDIT</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  button: {
    marginTop: 20,
    paddingVertical: 14,
    borderRadius: 10,
    backgroundColor: '#AD005A',
    alignItems: 'center',
  },
  text: {
    fontSize: 15,
    color: 'white',
    fontWeight: '600',
  },
});

export default EditButton;
