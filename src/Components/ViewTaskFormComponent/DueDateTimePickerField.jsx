// import React, {useState} from 'react';
// import {View, Text, Platform, TouchableOpacity, StyleSheet} from 'react-native';
// import DateTimePicker from '@react-native-community/datetimepicker';
// import {DateTimePickerAndroid} from '@react-native-community/datetimepicker';
// import AntDesign from 'react-native-vector-icons/AntDesign';
// import { colors } from '../../Constants/colors';

// const DueDatePickerComponent = ({
//   label = 'Due Date & Time',
//   value,
//   onChange,
// }) => {
//   const [mode, setMode] = useState ('date');
//   const [show, setShow] = useState (false);

//   const selectedDate = value || new Date (); // fallback if not passed

//   const handleChange = (event, selected) => {
//     if (Platform.OS === 'android' && event.type === 'neutral') {
//         setShow(false);
//         return;
//     }
//     setShow (false);
//     if (selected) {
//       if (mode === 'date') {
//         // On Android: chain time picker
//         if (Platform.OS === 'android') {
//           showAndroidPicker ('time', selected);
//         } else {
//           onChange (selected); // iOS: wait for time next
//         }
//       } else {
//         onChange (selected);
//       }
//     }
//   };

//   const showAndroidPicker = (type, dateVal = selectedDate) => {
//     DateTimePickerAndroid.open ({
//       value: dateVal,
//       mode: type,
//       is24Hour: true,
//       onChange: handleChange,
//     });
//   };

//   const showPicker = () => {
//     if (Platform.OS === 'android') {
//       showAndroidPicker ('date');
//     } else {
//       setMode ('date');
//       setShow (true);
//     }
//   };

//   return (
//     <View style={styles.wrapper}>
//       <Text style={styles.label}>
//         {label} 
//       </Text>

//       <TouchableOpacity style={styles.inputBox} onPress={showPicker}>
//         <Text style={styles.inputText}>
//         {value && (
//             <>
//                 {' '}
//                 {selectedDate.toLocaleDateString ()}
//                 {' '}
//                 {selectedDate.toLocaleTimeString ([], 
//                 {
//                 hour: '2-digit',
//                 minute: '2-digit',
//                 })}
//             </>
//         )}
          
//         </Text>
//         <View style={styles.iconContainer} >
//            <AntDesign name="calendar" size={24} color={colors.white}/>
//         </View>
//       </TouchableOpacity>

//       {show &&
//         Platform.OS === 'ios' &&
//         <DateTimePicker
//           value={selectedDate}
//           mode={mode}
//           display="default"
//           onChange={(e, selected) => {
//             if (mode === 'date') {
//               onChange (selected || selectedDate);
//               setMode ('time');
//               setShow (true); // keep showing
//             } else {
//               onChange (selected || selectedDate);
//               setShow ();
//             }
//           }}
//         />}
//     </View>
//   );
// };

// const styles = StyleSheet.create ({
//   wrapper: {
//     marginBottom: 15,
//   },
//   label: {
//     fontSize: 15,
//     fontWeight: '600',
//     marginBottom: 6,
//   },
//   inputBox: {
//     height: 48,
//     borderWidth: 1,
//     borderColor: '#ccc',
//     borderRadius: 8,
//     paddingHorizontal: 12,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//   },
//   inputText: {
//     fontSize: 15,
//     color: '#000',
//   },
//   iconContainer: {
//     marginRight: -11,
//     borderTopRightRadius: 8,
//     borderBottomRightRadius: 8,
//     backgroundColor: colors.purpleRed,
//     width: 45,
//     height: 48,
//     justifyContent: 'center',
//     alignItems: 'center',
//   }
// });

// export default DueDatePickerComponent;











import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Platform, StyleSheet } from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import Icon from "react-native-vector-icons/Feather";
import { colors } from "../../Constants/colors";

const DateTimeInputField = ({ value, onChange }) => {
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [dateInput, setDateInput] = useState(
    value ? new Date(value).toLocaleDateString("en-GB") : ""
  );
  const [timeInput, setTimeInput] = useState(
    value ? new Date(value).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }) : ""
  );
  const [dateError, setDateError] = useState("");
  const [timeError, setTimeError] = useState("");

  // ✅ Date manual entry
  const handleManualDateChange = (text) => {
    setDateInput(text);
    const regex = /^(\d{2})\/(\d{2})\/(\d{4})$/;
    if (regex.test(text)) {
      const [_, dd, mm, yyyy] = regex.exec(text);
      const day = parseInt(dd, 10);
      const month = parseInt(mm, 10) - 1;
      const year = parseInt(yyyy, 10);
      const temp = new Date(year, month, day);

      if (
        temp.getDate() === day &&
        temp.getMonth() === month &&
        temp.getFullYear() === year
      ) {
        setDateError("");
        const updated = value ? new Date(value) : new Date();
        updated.setFullYear(year, month, day);
        onChange(updated);
        return;
      }
    }
    setDateError("❌ Invalid date (dd/mm/yyyy)");
  };

  // ✅ Time manual entry
  const handleManualTimeChange = (text) => {
    setTimeInput(text);
    const regex = /^([01]\d|2[0-3]):([0-5]\d)$/;
    if (regex.test(text)) {
      const [_, hh, mm] = regex.exec(text);
      const updated = value ? new Date(value) : new Date();
      updated.setHours(parseInt(hh, 10), parseInt(mm, 10));
      setTimeError("");
      onChange(updated);
    } else {
      setTimeError("❌ Invalid time (HH:mm)");
    }
  };

  // ✅ Native picker callback
  const onChangeDateTime = (event, selectedDate) => {
    if (event.type === "dismissed") {
      setShowDatePicker(false);
      setShowTimePicker(false);
      return;
    }

    const currentDate = selectedDate || value || new Date();

    if (showDatePicker) {
      setShowDatePicker(false);
      setDateInput(currentDate.toLocaleDateString("en-GB"));
      setDateError("");
      const updated = value ? new Date(value) : new Date();
      updated.setFullYear(currentDate.getFullYear(), currentDate.getMonth(), currentDate.getDate());
      onChange(updated);
    }

    if (showTimePicker) {
      setShowTimePicker(false);
      setTimeInput(
        currentDate.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })
      );
      setTimeError("");
      const updated = value ? new Date(value) : new Date();
      updated.setHours(currentDate.getHours(), currentDate.getMinutes());
      onChange(updated);
    }
  };

  return (
    <View style={styles.container}>
    <Text style={styles.label}>Due Date & Time</Text>
      {/* Date Input */}
      <View style={styles.row}>
        <TextInput
          style={styles.input}
          placeholder="dd/mm/yyyy"
          value={dateInput}
          onChangeText={handleManualDateChange}
          keyboardType="numeric"
        />
        <TouchableOpacity onPress={() => setShowDatePicker(true)}>
        <View style={styles.iconContainer}>
          <Icon name="calendar" size={24} color={colors.white} />
        </View>
        </TouchableOpacity>
      </View>
      {dateError ? <Text style={styles.error}>{dateError}</Text> : null}

      {/* Time Input */}
      <View style={styles.row}>
        <TextInput
          style={styles.input}
          placeholder="HH:mm"
          value={timeInput}
          onChangeText={handleManualTimeChange}
          keyboardType="numeric"
        />
        <TouchableOpacity onPress={() => setShowTimePicker(true)}>
        <View style={styles.iconContainer}>
          <Icon name="clock" size={24} color={colors.white} style={styles.icon} />
        </View>
        </TouchableOpacity>
      </View>
      {timeError ? <Text style={styles.error}>{timeError}</Text> : null}

      {/* Native Pickers */}
      {showDatePicker && (
        <DateTimePicker
          value={value || new Date()}
          mode="date"
          display={Platform.OS === "ios" ? "inline" : "default"}
          onChange={onChangeDateTime}
        />
      )}
      {showTimePicker && (
        <DateTimePicker
          value={value || new Date()}
          mode="time"
          display={Platform.OS === "ios" ? "spinner" : "default"}
          onChange={onChangeDateTime}
        />
      )}
    </View>
  );
};

export default DateTimeInputField;

const styles = StyleSheet.create({
  // container: { marginVertical: 10 },
  row: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 5,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingHorizontal: 10,
    // backgroundColor: "#fff",
  },
  label: {
    fontSize: 15,
    marginBottom: 4,
    fontWeight: "600",
    color: "#222",
  },
  input: {
    flex: 1,
    height: 45,
    fontSize: 15,
    color: "#000",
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
  },
  error: {
    color: "red",
    fontSize: 12,
    marginLeft: 5,
  },
});








