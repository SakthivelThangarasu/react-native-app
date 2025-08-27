import React from 'react';
import { View, TextInput, Text, StyleSheet } from 'react-native';

const TaskNameInput = ({ value, onChangeText, error }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Task Name <Text style={styles.required}>*</Text></Text>
      <TextInput
        style={styles.input}
        placeholder="Enter Task Name"
        placeholderTextColor={'#999'}
        value={value}
        onChangeText={onChangeText}
      />
      {error ? (
        <Text style={styles.errorText}>{error}</Text>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { 
    marginBottom: 15
  },
  label: { 
    marginBottom: 4, 
    fontWeight: '600', 
    fontSize: 15 
  },
  required: {
    color: 'red',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    height: 48,
  },
  errorText: {
    color: 'red',
    marginTop: 4,
    fontSize: 14,
  },
  
});

export default TaskNameInput;
