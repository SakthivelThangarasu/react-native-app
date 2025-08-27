import React, {useState} from 'react';
import {
  View,
  Text,
  Modal,
  TextInput,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';

const userList = [
  {id: 1, name: 'sakthivel'},
  {id: 2, name: 'don'},
  {id: 3, name: 'dharani'},
  {id: 4, name: 'siva'},
  {id: 5, name: 'siva'},
  {id: 6, name: 'siva'},
  {id: 7, name: 'siva'},
  {id: 8, name: 'siva'},
  {id: 9, name: 'siva'},
  {id: 10, name: 'siva'},
];

const MultiSelectDropdown = ({value, onChange}) => {
  const [searchText, setSearchText] = useState ('');
  const [selectedUsers, setSelectedUsers] = useState ([]);
  const [dropdownVisible, setDropdownVisible] = useState (false);

  const toggleUser = user => {
    if (selectedUsers.some (u => u.id === user.id)) {
      setSelectedUsers (prev => prev.filter (u => u.id !== user.id));
    } else {
      setSelectedUsers (prev => [...prev, user]);
    }
  };

  const removeUser = id => {
    setSelectedUsers (prev => prev.filter (u => u.id !== id));
  };

  const filteredUsers = userList.filter (u =>
    u.name.toLowerCase ().includes (searchText.toLowerCase ())
  );

  const allSelected =
    filteredUsers.length > 0 &&
    filteredUsers.every (user =>
      selectedUsers.some (selected => selected.id === user.id)
    );
  
  const handleSelectAllToggle = () => {
  if (allSelected) {
    // Deselect all filtered users
    const updated = selectedUsers.filter(
      selected => !filteredUsers.some(f => f.id === selected.id)
    );
    setSelectedUsers(updated);
  } else {
    // Merge and select all filtered users
    const updated = [...selectedUsers];
    filteredUsers.forEach(user => {
      if (!updated.some(u => u.id === user.id)) {
        updated.push(user);
      }
    });
    setSelectedUsers(updated);
  }
};

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Teams</Text>

      <View style={styles.dropdownWrapper}>
        <View style={styles.chipsContainer}>
          {selectedUsers.length === 0
            ? <Text style={styles.placeholderText}>Select user</Text>
            : selectedUsers.map (user => (
                <View key={user.id} style={styles.chip}>
                  <Text style={styles.chipText}>{user.name}</Text>
                  <TouchableOpacity onPress={() => removeUser (user.id)}>
                    <Ionicons
                      name="close-circle-outline"
                      size={15}
                      color="#555"
                    />
                  </TouchableOpacity>
                </View>
              ))}
        </View>

        <View style={styles.rightContainer}>
          <TouchableOpacity
            onPress={() => setDropdownVisible (!dropdownVisible)}
          >
            <View style={styles.whiteIconBox}>
              <Icon
                name={
                  dropdownVisible ? 'keyboard-arrow-up' : 'keyboard-arrow-down'
                }
                size={22}
                color="#555"
              />
            </View>
          </TouchableOpacity>
          <TouchableOpacity style={styles.pinkIconBox}>
            <Icon name="keyboard-arrow-up" size={22} color="#fff" />
          </TouchableOpacity>
        </View>
      </View>

      <Modal
        visible={dropdownVisible}
        animationType="fade"
        transparent
        onRequestClose={() => setDropdownVisible (false)}
      >
        <TouchableOpacity
          style={styles.modalBackdrop}
          activeOpacity={1}
          onPressOut={() => setDropdownVisible (false)}
        >
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <TouchableOpacity onPress={handleSelectAllToggle}>
                <Icon
                  name={allSelected ? 'check-box' : 'check-box-outline-blank'}
                  size={29}
                  color={allSelected ? '#A60046' : '#aaa'}
                />
              </TouchableOpacity>

              <View style={styles.searchRow}>
                <Icon name="search" size={20} style={styles.searchIcon} />
                <TextInput
                  placeholder="Search"
                  value={searchText}
                  onChangeText={setSearchText}
                  style={styles.searchInput}
                />
              </View>

              <TouchableOpacity onPress={() => setDropdownVisible (false)}>
                <Icon name="close" size={20} />
              </TouchableOpacity>

            </View>
            <View style={styles.dropdown}>
              <FlatList
                data={filteredUsers}
                keyExtractor={item => item.id.toString ()}
                renderItem={({item}) => {
                  const isSelected = selectedUsers.some (u => u.id === item.id);
                  return (
                    <TouchableOpacity
                      style={[styles.item, isSelected && styles.selectedItem]}
                      onPress={() => toggleUser (item)}
                    >
                      <Icon
                        name={
                          isSelected ? 'check-box' : 'check-box-outline-blank'
                        }
                        size={20}
                        color={isSelected ? '#A60046' : '#aaa'}
                      />
                      <Text
                        style={[
                          styles.itemText,
                          isSelected && {color: '#A60046'},
                        ]}
                      >
                        {item.name}
                      </Text>
                    </TouchableOpacity>
                  );
                }}
              />

              <Text style={styles.selectionText}>
                {selectedUsers.length}
                {' '}
                item
                {selectedUsers.length !== 1 ? 's' : ''}
                {' '}
                selected.
              </Text>
            </View>
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

export default MultiSelectDropdown;

const styles = StyleSheet.create ({
  container: {
    // margin: 16,
  },
  label: {
    fontSize: 15,
    color: '#000',
    marginBottom: 6,
    fontWeight: '600',
  },
  dropdownWrapper: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 6,
    // backgroundColor: '#fff',
    justifyContent: 'space-between',
  },
  dropdown: {
    backgroundColor: '#fff',
    maxHeight: 200,
    // elevation: 5,
  },
  chipsContainer: {
    flexDirection: 'row',
    flex: 1,
    flexWrap: 'wrap',
    padding: 8,
  },
  placeholderText: {
    color: '#999',
    fontSize: 15,
    height: 30,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#c1c2c2ff',
    borderRadius: 10,
    paddingHorizontal: 5,
    paddingVertical: 1,
    marginRight: 6,
  },
  chipText: {
    height: 25,
    lineHeight: 25,
    textAlign: 'center',
    marginRight: 6,
    fontSize: 15,
    color: '#222',
  },
  rightContainer: {
    flexDirection: 'row',
    height: '100%',
  },
  whiteIconBox: {
    justifyContent: 'center',
    alignself: 'center',
    paddingHorizontal: 6,
    marginRight: 5,
    marginTop: 13,
  },
  pinkIconBox: {
    height: 50,
    width: 45,
    backgroundColor: '#A60046',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 10,
    marginRight: -6,
    borderTopRightRadius: 6,
    borderBottomRightRadius: 6,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '90%',
    maxHeight: '75%',
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 16,
    elevation: 5,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    // marginBottom: 12,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 1,
    borderBottomWidth: 1,
    borderRadius: 8,
    backgroundColor: '#fff',
    width: '90%',
    borderColor: '#ddd',
    paddingBottom: 4,
  },
  searchIcon: {
    marginRight: 6,
    marginLeft: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
  },
  selectedItem: {
    backgroundColor: '#E2DEFF',
    borderRadius: 6,
    paddingLeft: 4,
  },
  itemText: {
    marginLeft: 8,
    fontSize: 16,
  },
  selectionText: {
    marginTop: 10,
    padding: 8,
    fontSize: 16,
    color: '#000',
    fontWeight: '700',
    // textAlign: 'center',
  },
});
