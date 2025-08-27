import React, {useState} from 'react';
import {View, Text, Platform, TouchableOpacity, StyleSheet} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import {DateTimePickerAndroid} from '@react-native-community/datetimepicker';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { colors } from '../../Constants/colors';

const DatePickerComponent = ({
  label = 'Start Date & Time',
  value,
  onChange,
}) => {
  const [mode, setMode] = useState ('date');
  const [show, setShow] = useState (false);

  const selectedDate = value || new Date (); // fallback if not passed

  const handleChange = (event, selected) => {
    setShow (false);
    if (selected) {
      if (mode === 'date') {
        // On Android: chain time picker
        if (Platform.OS === 'android') {
          showAndroidPicker ('time', selected);
        } else {
          onChange (selected); // iOS: wait for time next
        }
      } else {
        onChange (selected);
      }
    }
  };

  const showAndroidPicker = (type, dateVal = selectedDate) => {
    DateTimePickerAndroid.open ({
      value: dateVal,
      mode: type,
      is24Hour: true,
      onChange: handleChange,
    });
  };

  const showPicker = () => {
    if (Platform.OS === 'android') {
      showAndroidPicker ('date');
    } else {
      setMode ('date');
      setShow (true);
    }
  };

  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>
        {label} 
      </Text>

      <TouchableOpacity style={styles.inputBox} onPress={showPicker}>
        <Text style={styles.inputText}>
          {selectedDate.toLocaleDateString ()}
          {' '}
          {selectedDate.toLocaleTimeString ([], {
            hour: '2-digit',
            minute: '2-digit',
          })}
        </Text>
        <View style={styles.iconContainer} >
           <AntDesign name="calendar" size={24} color={colors.white}/>
        </View>
      </TouchableOpacity>

      {show &&
        Platform.OS === 'ios' &&
        <DateTimePicker
          value={selectedDate}
          mode={mode}
          display="default"
          onChange={(e, selected) => {
            if (mode === 'date') {
              onChange (selected || selectedDate);
              setMode ('time');
              setShow (true); // keep showing
            } else {
              onChange (selected || selectedDate);
              setShow (false);
            }
          }}
        />}
    </View>
  );
};

const styles = StyleSheet.create ({
  wrapper: {
    marginBottom: 15,
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 6,
  },
  inputBox: {
    height: 48,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  inputText: {
    fontSize: 15,
    color: '#000',
  },
  iconContainer: {
    marginRight: -11,
    borderTopRightRadius: 8,
    borderBottomRightRadius: 8,
    backgroundColor: colors.purpleRed,
    width: 45,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
  }
});

export default DatePickerComponent;