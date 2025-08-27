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
];

const MultiSelectDropdown = ( {value=[], onChange} ) => {
  const [searchText, setSearchText] = useState ('');
  const [selectedUser, setSelectedUser] = useState ([]);
  const [dropdownVisible, setDropdownVisible] = useState (false);

  const toggleUser = user => {
    if (selectedUser && selectedUser.id === user.id) {
      setSelectedUser (user.id); // Deselect if same user tapped
    } else {
      setSelectedUser (user); // Select the new user
    }
  };

  const removeUser = () => {
  setSelectedUser([]);
};

  const filteredUsers = userList.filter (u =>
    u.name.toLowerCase ().includes (searchText.toLowerCase ())
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Assigned Users & Teams</Text>
      <Text style={styles.label}>Assigned To</Text>

      <View style={styles.dropdownWrapper}>
        <View style={styles.chipsContainer}>
          {selectedUser
            ? <View style={styles.chip}>
                <Text style={styles.chipText}>{selectedUser.name}</Text>
                <TouchableOpacity onPress={removeUser}>
                  <Ionicons
                    name="close-circle-outline"
                    size={15}
                    color="#555"
                  />
                </TouchableOpacity>
              </View>
            : <Text style={styles.placeholderText}>Select user</Text>}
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
              <TouchableOpacity>
                <Icon name="check-box-outline-blank" size={29} color="#aaa" />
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
                value1={[selectedUser]}
                onChange={setSelectedUser}
                renderItem={({item}) => {
                  const isSelected =
                    selectedUser && selectedUser.id === item.id;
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
                {selectedUser ? 1 : 0} item{selectedUser ? '' : 's'} selected.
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
    marginBottom: 16,
  },
  title: {
    fontSize: 17,
    fontWeight: '600',
    color: '#A60046',
    marginBottom: 8,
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
