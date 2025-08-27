import React from 'react';
import {View, TextInput, Text, StyleSheet} from 'react-native';

const DescriptionInput = ({value, onChange, error}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>
        Description <Text style={styles.required}>*</Text>
      </Text>
      <TextInput
        style={styles.input}
        placeholder="Write description"
        placeholderTextColor={'#999'}
        value={value}
        onChangeText={onChange}
        multiline
        numberOfLines={4}
      />
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
};

const styles = StyleSheet.create ({
  container: {
    marginBottom: 15,
  },
  label: {
    marginBottom: 4,
    fontWeight: '600',
    fontSize: 15,
  },
  required: {
    color: 'red',
  },
  errorText: {
    color: 'red',
    marginTop: 4,
    fontSize: 14,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    textAlignVertical: 'top',
    height: 100,
  },
});

export default DescriptionInput;
