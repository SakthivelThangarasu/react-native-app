import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Entypo from 'react-native-vector-icons/Entypo';
import { colors } from '../../Constants/colors';


const AttachmentUploader = ({ onPress }) => (
  <View style={styles.container}>
    <Text style={styles.label}>Attachment</Text>
    <TouchableOpacity style={styles.uploadBox} onPress={onPress}>
      <Entypo name="attachment" size={20} color="#fff" />
    </TouchableOpacity>
  </View>
);

const styles = StyleSheet.create({
  container: { marginBottom: 16},
  label: { fontWeight: '600', marginBottom: 8, fontSize: 15 },
  uploadBox: {
    // borderWidth: 1,
    // borderStyle: 'dashed',
    borderColor: '#bbb',
    backgroundColor: colors.purpleRed,
    borderRadius: 8,
    width: 40,
    height: 40,
    padding: 10,
    alignItems: 'center',
    alignSelf: 'flex-start',
    justifyContent: 'center',
  },
  text: {
    color: '#888',
    marginTop: 10,
    textAlign: 'center',
  },
});

export default AttachmentUploader;