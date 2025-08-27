import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Feather from 'react-native-vector-icons/Feather';
import Ionicons from 'react-native-vector-icons/Ionicons';
import ClientCard from '../../Components/TaskOverViewComponent/ClientCard';
import SimpleLineIcons from 'react-native-vector-icons/SimpleLineIcons';
import {colors} from '../../Constants/colors';
import {useNavigation} from '@react-navigation/native';

const clientsData = [
  {
    id: 'INFY/CLIENT/0761',
    name: 'Aswath Associates',
    mobile: '917538838751',
    type: 'B2C',
    created: 'Tue Jul 8 2025',
    updated: 'Tue Jul 8 2025',
    creator: 'Admin Infy',
  },
  {
    id: 'INFY/CLIENT/0762',
    name: 'Aswath Associates',
    mobile: '917538838751',
    type: 'B2B',
    created: 'Tue Jul 8 2025',
    updated: 'Tue Jul 8 2025',
    creator: 'Admin Infy',
  },
  {
    id: 'INFY/CLIENT/0763',
    name: 'Aswath Associates',
    mobile: '917538838751',
    type: 'Frenchises',
    created: 'Tue Jul 8 2025',
    updated: 'Tue Jul 8 2025',
    creator: 'Admin Infy',
  },
  {
    id: 'INFY/CLIENT/0764',
    name: 'Aswath Associates',
    mobile: '917538838751',
    type: 'Distributor',
    created: 'Tue Jul 8 2025',
    updated: 'Tue Jul 8 2025',
    creator: 'Admin Infy',
  },
  {
    id: 'INFY/CLIENT/0765',
    name: 'Aswath Associates',
    mobile: '917538838751',
    type: 'sakthi',
    created: 'Tue Jul 8 2025',
    updated: 'Tue Jul 8 2025',
    creator: 'Admin Infy',
  },
  {
    id: 'INFY/CLIENT/0762',
    name: 'Aswath Associates',
    mobile: '917538838751',
    type: 'Vendor',
    created: 'Tue Jul 8 2025',
    updated: 'Tue Jul 8 2025',
    creator: 'Admin Infy',
  },
  // Add more if needed
];

console.log (clientsData);

const LeadView = () => {
  const [search, setSearch] = useState ('');
  const [visible, setVisible] = useState (false);
  // const [selected, setSelected] = useState ('All');

  const handleSelect = option => {
    setSelected (option);
    setVisible (false);
  };

  const navigation = useNavigation ();

  const handleLeadForm = () => navigation.navigate ('AddLeadScreen'); // ✅ screen must be declared in the Stack.Navigator

  return (
    <LinearGradient
      colors={[colors.backScreenGradient1, colors.backScreenGradient2]} // White to light blue gradient
      start={{x: 0, y: 1}} // Gradient starts at top-left
      end={{x: 1, y: 1}} // Gradient ends at bottom-right
      style={[styles.gradientContainer, {padding: 16}]}
    >

      <View style={styles.viewContainer}>
        {/* Title */}
        <Text style={styles.title}>Lead Overviews</Text>
        <TouchableOpacity style={styles.button} onPress={handleLeadForm}>
          <View>
            <Text style={styles.buttonText}>Add Lead</Text>
          </View>
          <View>
            <Feather
              style={styles.icon1}
              name="plus"
              color={colors.white}
              size={24}
            />
          </View>
        </TouchableOpacity>
        {/* Search and Buttons */}
        <View style={styles.searchContainer}>
          <View style={styles.searchWrapper}>
            <Ionicons
              name="search-sharp"
              size={24}
              color={colors.gray}
              style={styles.icon}
            />
            <TextInput
              value={search}
              onChangeText={setSearch}
              editable={true}
              multiline={false}
              style={styles.input}
              placeholder="Search..."
              placeholderTextColor={colors.lightGray}
            />
            <TouchableOpacity style={styles.button1}>
              <Ionicons name="options-outline" color={colors.white} size={25} />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.button2}
              onPress={() => setVisible (!visible)}
            >
              <SimpleLineIcons name="options-vertical" color="#000" size={22} />
            </TouchableOpacity>

            {visible &&
              <View style={styles.dropdown}>
                <TouchableOpacity
                  style={styles.item}
                  // onPress={() => handleSelect ('All')}
                >
                  <Text style={styles.itemText}>All</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.item}
                  // onPress={() => handleSelect ('Own')}
                >
                  <Text style={styles.itemText}>Own</Text>
                </TouchableOpacity>
              </View>}
            {/* <Text style={styles.selectedText}>Selected: {selected}</Text> */}
          </View>

        </View>

        <ScrollView style={styles.container}>
          {/* Client List */}
          {clientsData
            .filter (item =>
              item.name.toLowerCase ().includes (search.toLowerCase ())
            )
            .map ((client, idx) => <ClientCard key={idx} client={client} />)}
        </ScrollView>

      </View>
    </LinearGradient>
  );
};

export default LeadView;

const styles = StyleSheet.create ({
  gradientContainer: {
    flex: 1,
  },
  viewContainer: {
    flex: 1,
    padding: 15,
    borderRadius: 15,
    backgroundColor: colors.white,
  },
  container: {
    borderRadius: 15,
  },
  title: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  statusContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  searchWrapper: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingHorizontal: 10,
    height: 45,
    elevation: 2,
  },
  icon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    fontWeight: '600',
    fontSize: 14,
    color: '#333',
  },
  button2: {
    //   width: 35,
    height: 47,
    // backgroundColor: colors.purpleRed,
    justifyContent: 'center',
    alignItems: 'center',
    //   borderRadius: 8,
    // marginLeft: 2,
    marginRight: -12,
    padding: 8,
    alignSelf: 'flex-center',
  },
  dropdown: {
    position: 'absolute',
    right: 0,
    top: -83,
    backgroundColor: '#fff',
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#ccc',
    elevation: 5,
    zIndex: 999,
  },
  item: {
    padding: 10,
  },
  itemText: {
    fontSize: 13,
    color: '#333',
    fontWeight: '600',
  },
  selectedText: {
    marginTop: 16,
    fontSize: 13,
  },
  button1: {
    width: 35,
    height: 35,
    backgroundColor: colors.purpleRed,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    marginLeft: 8,
    marginRight: -4,
  },
  button: {
    flexDirection: 'row',
    width: 125,
    height: 40,
    backgroundColor: colors.purpleRed,
    alignItems: 'center',
    borderRadius: 5,
    marginBottom: 15,
  },
  buttonText: {
    marginLeft: 10,
    alignItems: 'center',
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  icon1: {
    marginLeft: 13,
    color: '#fff',
    fontSize: 25,
    fontWeight: 'bold',
  },
  btnText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  iconImage: {
    width: 20,
    height: 20,
    tintColor: '#fff',
  },
});
