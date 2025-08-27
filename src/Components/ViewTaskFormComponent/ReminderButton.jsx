import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import AntDesign from 'react-native-vector-icons/AntDesign';

const popupOptions = ['Popup', 'Email'];
const timeOptions = [
  'On time',
  '1 min before',
  '5 min before',
  '10 min before',
  '30 min before',
  '1 hour before',
];

const ReminderList = () => {
  const [reminders, setReminders] = useState([
    // { id: Date.now(), popup: 'Popup', time: 'On time' },
  ]);

  // const handleAdd = () => {
  //   const next = getNextReminder();
  //   if (!next) return;

  //   const newReminder = {
  //     id: Date.now()+Math.random(),
  //     popup: next.popup,
  //     time: next.time,
  //   };
  //   setReminders(prev => [
  //     ...prev,
  //     newReminder,
  //     // { id: Date.now(), popup: 'Popup', time: 'On time' },
  //   ]);
  // };

  const handleAdd = () => {
  // Loop through all possible unique pairs
  for (let i = 0; i < popupOptions.length; i++) {
    for (let j = 0; j < timeOptions.length; j++) {
      const popup = popupOptions[i];
      const time = timeOptions[j];

      const alreadyExists = reminders.some(
        (r) => r.popup === popup && r.time === time
      );

      if (!alreadyExists) {
        const newReminder = {
          id: Date.now() + Math.random(),
          popup,
          time,
        };

        setReminders((prev) => [...prev, newReminder]);
        return; // ✅ Add only one per press
      }
    }
  }

  // Optional: Alert if all 12 are already added
  console.log('All 12 unique combinations already added.');
};

  const handleDelete = id => {
    setReminders(prev => prev.filter(r => r.id !== id));
  };



  const handlePopupSelect = (id, value) => {
    setReminders(prev =>
      prev.map(r => (r.id === id ? { ...r, popup: value } : r))
    );
  };

  const handleTimeSelect = (id, value) => {
    setReminders(prev =>
      prev.map(r => (r.id === id ? { ...r, time: value } : r))
    );
  };


// Count how many of each popup type
  const getPopupCount = (type) =>
    reminders.filter(r => r.popup === type).length;

  const getEmailCount = (type) =>
    reminders.filter(r => r.popup === type).length;

  const getNextReminder = () => {
    const popupCount = getPopupCount('Popup');
    const emailCount = getEmailCount('Email');

    if (popupCount < 6) {
      return {
        popup: 'Popup',
        time: timeOptions[popupCount],
      };
    } else if (emailCount < 6) {
      return {
        popup: 'Email',
        time: timeOptions[emailCount],
      };
    } else {
      return null; // no more reminders allowed
    }
  };


  const getAvailablePopupOptions = (id) => {
  const used = reminders.filter(r => r.id !== id).map(r => r.popup);
  return popupOptions.filter(option => !used.includes(option));
};

const getAvailableTimeOptions = (id) => {
  const used = reminders.filter(r => r.id !== id).map(r => r.time);
  return timeOptions.filter(option => !used.includes(option));
};

// const allPopupsUsed = popupOptions.length <= reminders.length;
const allTimesUsed = timeOptions.length <= reminders.length;

// const canAddReminder = reminders.length < Math.min(timeOptions.length);
const canAddReminder = reminders.length < 12;


// const canAddMore = reminders.length < popupOptions.length * timeOptions.length;

  const canAdd = reminders.length < 12;


const isPopupOptionUsed = (option, currentId) =>
  reminders.some(r => r.popup === option && r.id !== currentId);

const isTimeOptionUsed = (option, currentId) =>
  reminders.some(r => r.time === option && r.id !== currentId);



  return (
    <View style={styles.container}>
      <Text style={styles.label}>Task Reminder</Text>

      {reminders.map(reminder => (
        <View key={reminder.id} style={styles.row}>
          <Dropdown
            value={reminder.popup}
            options={popupOptions}
            // disabledOptions={popupOptions.filter(opt => isPopupOptionUsed(opt, reminder.id))}
            onSelect={val => handlePopupSelect(reminder.id, val)}
          />
          <Dropdown
            value={reminder.time}
            options={timeOptions}
            disabledOptions={timeOptions.filter(opt => isTimeOptionUsed(opt, reminder.id))}
            onSelect={val => handleTimeSelect(reminder.id, val)}
          />
          <TouchableOpacity
            style={styles.deleteButton}
            onPress={() => handleDelete(reminder.id)}>
            <AntDesign name="delete" size={15} color="#fff" />
          </TouchableOpacity>
        </View>
      ))}

      {canAddReminder && (
        <TouchableOpacity style={styles.addButton} onPress={handleAdd}>
          <Icon name="add" size={28} color="#fff" />
        </TouchableOpacity>
      )}
    </View>
  );
};

// Dropdown Component
const Dropdown = ({ value, options, disabledOptions = [], onSelect }) => {
  const [visible, setVisible] = useState(false);

  const handleOptionPress = (option) => {
    if (!disabledOptions.includes(option)) {
      onSelect(option);
      setVisible(false);
    }
  };

  return (
    <>
      <TouchableOpacity
        style={styles.dropdown}
        onPress={() => setVisible(true)}>
        <Text style={styles.dropdownText}>{value}</Text>
        <Icon name="arrow-drop-down" size={24} />
      </TouchableOpacity>

      <Modal transparent visible={visible} animationType="fade">
        <TouchableOpacity
          style={styles.modalBackdrop}
          onPress={() => setVisible(false)}>
          <View style={styles.modalContainer}>
            {options.map(option => {
              const disabled = disabledOptions.includes(option);
              return (
                <TouchableOpacity
                  key={option}
                  style={styles.modalItem}
                  onPress={() => handleOptionPress(option)}
                  disabled={disabled}
                >
                  <Text
                    style={[
                      styles.modalText,
                      disabled && { opacity: 0.3 }, // transparent look
                    ]}
                  >
                    {option}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </TouchableOpacity>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 10,
  },
  label: {
    fontSize: 15,
    fontWeight: 'bold',
    marginBottom: 6,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ccc',
    overflow: 'hidden',
    marginBottom: 10,
  },
  dropdown: {
    flex: 1,
    padding: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderRightWidth: 1,
    borderColor: '#ccc',
  },
  dropdownText: {
    fontSize: 14,
    color: '#000',
  },
  deleteButton: {
    backgroundColor: '#9b0033',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 12,
    width: 45,
    height: 50,
  },
  addButton: {
    marginTop:5,
    marginBottom: 10,
    width: 40,
    height: 40,
    backgroundColor: '#9b0033',
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalBackdrop: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#00000066',
  },
  modalContainer: {
    backgroundColor: '#fff',
    margin: 32,
    borderRadius: 8,
    padding: 8,
  },
  modalItem: {
    padding: 12,
  },
  modalText: {
    fontSize: 16,
    color: '#000',
  },
});

export default ReminderList;
