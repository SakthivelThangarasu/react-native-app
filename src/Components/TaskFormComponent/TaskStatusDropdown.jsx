import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Modal,
  FlatList,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const taskStatusOptions = [
  { label: 'New', value: 'New' },
  { label: 'Pending', value: 'Pending' },
  { label: 'InProgress', value: 'InProgress' },
  { label: 'Partially Completed', value: 'Partially Completed' },
  { label: 'Completed', value: 'Completed' },
  { label: 'Deferred', value: 'Deferred' },
  { label: 'Cancelled', value: 'Cancelled' },
];

const TaskStatusDropdown = ({ value, onChange }) => {
  const [visible, setVisible] = useState(false);

  const selectedLabel =
    taskStatusOptions.find(item => item.value === value)?.label || 'Select Task Status';

  const handleSelect = item => {
    onChange(item.value);
    setVisible(false);
  };

  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>Task Status</Text>

      {/* Dropdown Button */}
      <TouchableOpacity
        style={styles.dropdownButton}
        onPress={() => setVisible(true)}
      >
        <Text
          style={[
            styles.dropdownText,
            selectedLabel === 'Select Task Status' && styles.placeholderText,
          ]}
        >
          {selectedLabel}
        </Text>
        <Icon name={visible ? 'keyboard-arrow-up' : 'keyboard-arrow-down'} size={24} color="#555" />
      </TouchableOpacity>

      {/* Modal with FlatList */}
      <Modal visible={visible} transparent animationType="fade">
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPressOut={() => setVisible(false)}
        >
          <View style={styles.modalContent}>
            <FlatList
              data={taskStatusOptions}
              keyExtractor={item => item.value}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.option}
                  onPress={() => handleSelect(item)}
                >
                  <Text style={styles.optionText}>{item.label}</Text>
                </TouchableOpacity>
              )}
            />
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 16,
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 6,
  },
  dropdownButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 48,
    // backgroundColor: '#fff',
  },
  dropdownText: {
    fontSize: 15,
    color: '#000',
  },
  placeholderText: {
    color: '#999',
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 20,
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 8,
    maxHeight: 250,
    paddingVertical: 8,
    elevation: 5,
  },
  option: {
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  optionText: {
    fontSize: 16,
    color: '#333',
  },
});

export default TaskStatusDropdown;
