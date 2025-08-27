import React, {useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Modal,
  FlatList,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { colors } from '../../Constants/colors';
import { useNavigation } from '@react-navigation/native';

const options = [
    {label: 'Client', value: 'client'},
    {label: 'Project', value: 'project'},
    {label: 'Lead', value: 'lead'},
    {label: 'Meeting', value: 'meeting'},
    {label: 'Call', value: 'call'},
    {label: 'Ticket', value: 'ticket'},
    {label: 'Contract', value: 'contract'},
    {label: 'Firm', value: 'firm'},
    {label: 'Job', value: 'job'},
    {label: 'Job App', value: 'jobapp'},
  ];

const ParentDropdown = ({label = 'Parent', value, onChange , error}) => {
  const [visible, setVisible] = useState(false);

  const navigation = useNavigation ();
  
  // const handleLeadForm = () => navigation.navigate('LeadFormScreen');
  const handleAllForm = (screenName) => {
    if(!screenName) return
    navigation.navigate(screenName);
  };

  const selectedLabel = options.find(item => item.value === value)?.label || 'Select';

  const handleSelect = item => {
    onChange(item.value);
    setVisible(false);
  };
  const connectForms = (name) => {
    if (name === "Lead") {
      return "LeadFormScreen";
    }
    else if (name === "Project") {
      return "ProjectFormScreen"; 
    }
    else if (name === "Job") {
      return "JobFormScreen"; 
    }
    else if (name === "Job App") {
      return "JobApplicationFormScreen"; 
    }
    else if (name === "Meeting") {
      return "MeetingFormScreen"; 
    }
    else if (name === "Call") {
      return "CallFormScreen"; 
    }
    else if (name === "Ticket") {
      return "TicketFormScreen"; 
    }
    else if (name === "Contract") {
      return "ContractFormScreen"; 
    }
    else if (name === "Client") {
      return "ClientFormScreen"; 
    }
    else if (name === "Firm") {
      return "FirmFormScreen"; 
    }
  return null
  }

  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>
        {label} <Text style={styles.required}>*</Text>
      </Text>

      {/* Full Row Container */}
      <View style={styles.rowContainer}>
        {/* Left Dropdown Label */}
        <TouchableOpacity style={styles.dropdownButton} onPress={() => setVisible(true)}>
          <Text   style={[styles.dropdownText, selectedLabel === 'Select' && styles.placeholderText]}>{selectedLabel}</Text>
          <Icon
            name={visible ? 'keyboard-arrow-up' : 'keyboard-arrow-down'}
            size={24}
            color="#555"
            style={{marginRight: -8}}
          />
        </TouchableOpacity>
        {console.log("selectedLabel", selectedLabel)}

        {/* Middle Selected Value Section */}
        <View style={styles.selectedValueBox}>
          <Text 
          style={styles.valueText} placeholder="Select" ></Text>
        </View>

        {/* Right Icon Button */}
        <TouchableOpacity style={styles.arrowButton} onPress={() => {
          handleAllForm(connectForms(selectedLabel));
        }}>
          <Icon name="keyboard-arrow-up" size={24} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* Modal Dropdown List */}
      <Modal visible={visible} transparent animationType="fade">
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPressOut={() => setVisible(false)}>
          <View style={styles.dropdown}>
            <FlatList
              data={options}
              keyExtractor={item => item.value}
              renderItem={({item}) => (
                <TouchableOpacity
                  style={styles.option}
                  onPress={() => handleSelect(item)}>
                  <Text style={styles.optionText}>{item.label}</Text>
                </TouchableOpacity>
              )}
            />
          </View>
        </TouchableOpacity>
      </Modal>
      {error ? (
          <Text style={styles.errorText}>{error}</Text>
        ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 15,
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 6,
  },
  required: {
    color: 'red',
  },
  rowContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 6,
    overflow: 'hidden',
    height: 48,
  },
  placeholderText: {
    color: '#999',
  },
  dropdownButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderColor: '#ccc',
    borderWidth: 1,
    borderTopLeftRadius: 6,
    borderBottomLeftRadius: 6,
    paddingHorizontal: 10,
    height: 48,
    width: 110,
  },
  dropdownText: {
    fontSize: 14,
    fontWeight: '500',
  },
  selectedValueBox: {
    flex: 1,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#ccc',
    height: 48,
    justifyContent: 'center',
    paddingHorizontal: 10,
 },
  valueText: {
    fontSize: 14,
    color: '#333',
  },
  arrowButton: {
    height: 48,
    width: 45,
    backgroundColor: colors.purpleRed,
    justifyContent: 'center',
    alignItems: 'center',
    borderTopRightRadius: 6,
    borderBottomRightRadius: 6,
  },
  errorText: {
    color: "red",
    marginTop: 4,
    fontSize: 14,
    marginBottom: -5
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 20,
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  dropdown: {
    backgroundColor: '#fff',
    borderRadius: 8,
    maxHeight: 250,
    paddingVertical: 8,
    elevation: 5,
  },
  option: {
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  optionText: {
    fontSize: 16,
    color: '#333',
  },
});

export default ParentDropdown;


