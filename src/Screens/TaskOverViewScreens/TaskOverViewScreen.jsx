// // TaskOverViewScreen.jsx This is working code TaskOverViewScreen.jsx page
// import React, {useState} from 'react';
// import {
//   View,
//   Text,
//   StatusBar,
//   StyleSheet,
//   TextInput,
//   ScrollView,
//   TouchableOpacity,
// } from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';
// import StatusCard from '../../Components/TaskOverViewComponent/StatusCard';
// import Feather from 'react-native-vector-icons/Feather';
// import Ionicons from 'react-native-vector-icons/Ionicons';
// import ClientCard from '../../Components/TaskOverViewComponent/ClientCard';
// import {colors} from '../../Constants/colors';
// import {useNavigation} from '@react-navigation/native';

// // const clientsData = [
// //   {
// //     id: 'INFY/CLIENT/0761',
// //     name: 'Aswath Associates',
// //     parent: 'Lead',
// //     parentname: 'Suresh',
// //     status: 'In Progress',
// //     priority: 'Low',
// //     type: 'B2C',
// //     created: 'Tue Jul 8 2025',
// //     updated: 'Tue Jul 8 2025',
// //     creator: 'Admin Infy',
// //   },
// //   {
// //     id: 'INFY/CLIENT/0761',
// //     name: 'Aswath Associates',
// //     parent: 'Lead',
// //     parentname: 'Suresh',
// //     status: 'In Progress',
// //     priority: 'Low',
// //     type: 'B2B',
// //     created: 'Tue Jul 8 2025',
// //     updated: 'Tue Jul 8 2025',
// //     creator: 'Admin Infy',
// //   },
// //   {
// //     id: 'INFY/CLIENT/0761',
// //     name: 'Aswath Associates',
// //     parent: 'Lead',
// //     parentname: 'Suresh',
// //     status: 'In Progress',
// //     priority: 'Low',
// //     type: 'Frenchises',
// //     created: 'Tue Jul 8 2025',
// //     updated: 'Tue Jul 8 2025',
// //     creator: 'Admin Infy',
// //   },
// //   {
// //     id: 'INFY/CLIENT/0761',
// //     name: 'Aswath Associates',
// //     parent: 'Lead',
// //     parentname: 'Suresh',
// //     status: 'In Progress',
// //     priority: 'Low',
// //     type: 'Distributor',
// //     created: 'Tue Jul 8 2025',
// //     updated: 'Tue Jul 8 2025',
// //     creator: 'Admin Infy',
// //   },
// //   {
// //     id: 'INFY/CLIENT/0761',
// //     name: 'Aswath Associates',
// //     parent: 'Lead',
// //     parentname: 'Suresh',
// //     status: 'In Progress',
// //     priority: 'Low',
// //     type: 'Vendor',
// //     created: 'Tue Jul 8 2025',
// //     updated: 'Tue Jul 8 2025',
// //     creator: 'Admin Infy',
// //   },
// //   {
// //     id: 'INFY/CLIENT/0761',
// //     name: 'Aswath Associates',
// //     parent: 'Lead',
// //     parentname: 'Suresh',
// //     status: 'In Progress',
// //     priority: 'Low',
// //     type: 'Vendors',
// //     created: 'Tue Jul 8 2025',
// //     updated: 'Tue Jul 8 2025',
// //     creator: 'Admin Infy',
// //   },

// //   // Add more if needed
// // ];

// // console.log (clientsData);

// const TaskOverViewScreen = () => {
//   const [search, setSearch] = useState ('');
//   const [clientsData, setClientsData] = useState (
//     [
//       // {
//       //   id: 'INFY/CLIENT/0761',
//       //   name: 'Aswath Associates',
//       //   parent: 'Lead',
//       //   parentname: 'Suresh',
//       //   status: 'In Progress',
//       //   priority: 'Low',
//       //   type: 'B2C',
//       //   created: 'Tue Jul 8 2025',
//       //   updated: 'Tue Jul 8 2025',
//       //   creator: 'Admin Infy',
//       // },
//     ]
//   );

//   const navigation = useNavigation ();

//   const lastId = clientsData.length > 0
//     ? Math.max (...clientsData.map (client => client.orderNumber || 0))
//     : 0;

//   // const handleTaskForm = () => navigation.navigate ('TaskFormScreen'); // ✅ screen must be declared in the Stack.Navigator

//   const handleTaskForm = () => {
//     navigation.navigate ('TaskFormScreen', {
//       lastId,
//       addClient: newClient => setClientsData (prev => [...prev, newClient]),
//     });
//   };

//   const totalTasks = clientsData.length;
//   const inProgressCount = clientsData.filter (
//     item => item.status === 'InProgress'
//   ).length;
//   const pendingCount = clientsData.filter (item => item.status === 'Pending')
//     .length;
//   const highPriorityCount = clientsData.filter (
//     item => item.status === 'Deferred'
//   ).length;

//   return (
//     <LinearGradient
//       colors={[colors.backScreenGradient1, colors.backScreenGradient2]} // White to light blue gradient
//       start={{x: 0, y: 1}} // Gradient starts at top-left
//       end={{x: 1, y: 1}} // Gradient ends at bottom-right
//       style={[styles.gradientContainer, {padding: 16}]}
//     >
//       <StatusBar backgroundColor={colors.secondary} barStyle="light-content" />

//       <View style={styles.viewContainer}>
//         {/* Title */}
//         <Text style={styles.title}>Task Overviews</Text>

//         {/* Status Cards */}
//         <View style={styles.statusContainer}>
//           <StatusCard
//             // value="213"
//             value={totalTasks.toString ()}
//             label="Total Tasks"
//             color={{bg: colors.lightPurple}}
//             icon="user-check"
//             iconLib="feather"
//             gradientColors={[
//               colors.firstIconGradient1,
//               colors.firstIconGradient2,
//             ]}
//           />
//           <StatusCard
//             // value="1"
//             value={inProgressCount.toString ()}
//             label="In Progress"
//             color={{bg: colors.lightYellow}}
//             icon="spinner"
//             iconLib="fontawesome"
//             gradientColors={[
//               colors.secondIconGradient1,
//               colors.secondIconGradient2,
//             ]}
//           />
//           <StatusCard
//             // value="0"
//             value={pendingCount.toString ()}
//             label="Pending"
//             color={{bg: colors.lightBlue}}
//             icon="clock-fast"
//             iconLib="material"
//             gradientColors={[
//               colors.thirdIconGradient1,
//               colors.thirdIconGradient2,
//             ]}
//           />
//           <StatusCard
//             // value="1"
//             value={highPriorityCount.toString ()}
//             label="High Priority"
//             color={{bg: colors.lightRed}}
//             icon="star-fill"
//             iconLib="octicons"
//             gradientColors={[
//               colors.fourthIconGradient1,
//               colors.fourthIconGradient2,
//             ]}
//           />
//         </View>

//         {/* Search and Buttons */}
//         <View style={styles.searchContainer}>
//           <View style={styles.searchWrapper}>
//             <Ionicons
//               name="search-sharp"
//               size={24}
//               color={colors.gray}
//               style={styles.icon}
//             />
//             <TextInput
//               value={search}
//               onChangeText={setSearch}
//               editable={true}
//               multiline={false}
//               style={styles.input}
//               placeholder="Search..."
//               placeholderTextColor={colors.lightGray}
//             />
//             <TouchableOpacity style={styles.button1}>
//               <Ionicons name="options-outline" color={colors.white} size={25} />
//             </TouchableOpacity>
//           </View>

//           <TouchableOpacity style={styles.button} onPress={handleTaskForm}>
//             <Feather name="plus" color={colors.white} size={28} />
//           </TouchableOpacity>
//         </View>

//         {/* Client List only name */}
//         {/* <ScrollView style={styles.container}>
//             {clientsData
//               .filter (item =>
//                 item.name.toLowerCase ().includes (search.toLowerCase ())
//               )
//               .map ((client, idx) => <ClientCard key={idx} client={client} />)}
//           </ScrollView> */}

//         {/* Client List by id and name */}
//         {/* <ScrollView style={styles.container}>
//           {clientsData
//             .filter (item => {
//               const query = search.toLowerCase ();
//               return (
//                 item.name.toLowerCase ().includes (query) || // ✅ search by name
//                 item.id.toLowerCase ().includes (query) // ✅ search by id
//               );
//             })
//             .map ((client, idx) => <ClientCard key={idx} client={client} />)}
//         </ScrollView> */}

//         {/* Client List by id and name, Validation empty data not found*/}
//         <ScrollView style={styles.container}>
//           {(() => {
//             try {
//               const filtered = clientsData.filter (item => {
//                 const query = search.toLowerCase ();
//                 return (
//                   item.name.toLowerCase ().includes (query) ||
//                   item.id.toLowerCase ().includes (query)
//                 );
//               });

//               if (filtered.length === 0) {
//                 return (
//                   <Text
//                     style={{
//                       textAlign: 'center',
//                       fontWeight: '600',
//                       marginTop: 20,
//                       color: colors.purpleRed, 
//                       fontSize: 17,
//                     }}
//                   >
//                     🚫 No clients data not found.
//                   </Text>
//                 );
//               }

//               return filtered.map ((client, idx) => (
//                 <ClientCard key={idx} client={client} />
//               ));
//             } catch (error) {
//               return (
//                 <Text
//                   style={{textAlign: 'center', marginTop: 20, color: colors.purpleRed, fontSize: 20}}
//                 >
//                   ⚠️ Something went wrong: {error.message}
//                 </Text>
//               );
//             }
//           }) ()}
//         </ScrollView>

//       </View>
//     </LinearGradient>
//   );
// };

// export default TaskOverViewScreen;

// const styles = StyleSheet.create ({
//   gradientContainer: {
//     flex: 1,
//   },
//   viewContainer: {
//     flex: 1,
//     padding: 13,
//     borderRadius: 15,
//     backgroundColor: colors.white,
//   },
//   container: {
//     borderRadius: 15,
//   },
//   title: {
//     flexDirection: 'row',
//     flexWrap: 'wrap',
//     justifyContent: 'space-between',
//     fontSize: 20,
//     fontWeight: 'bold',
//     marginBottom: 12,
//   },
//   statusContainer: {
//     flexDirection: 'row',
//     flexWrap: 'wrap',
//     justifyContent: 'space-between',
//     marginTop: 20,
//   },
//   searchContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginBottom: 10,
//   },
//   searchWrapper: {
//     flex: 1,
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: colors.white,
//     borderRadius: 8,
//     paddingHorizontal: 10,
//     height: 45,
//     elevation: 2,
//   },
//   icon: {
//     marginRight: 8,
//   },
//   input: {
//     flex: 1,
//     fontWeight: '600',
//     fontSize: 14,
//     color: '#333',
//   },

//   button1: {
//     width: 35,
//     height: 35,
//     backgroundColor: colors.purpleRed,
//     justifyContent: 'center',
//     alignItems: 'center',
//     borderRadius: 8,
//     marginLeft: 8,
//     marginRight: -4,
//   },
//   button: {
//     width: 40,
//     height: 40,
//     backgroundColor: colors.purpleRed,
//     justifyContent: 'center',
//     alignItems: 'center',
//     borderRadius: 8,
//     marginLeft: 8,
//   },
//   btnText: {
//     color: '#fff',
//     fontSize: 20,
//     fontWeight: 'bold',
//   },
//   iconImage: {
//     width: 20,
//     height: 20,
//     tintColor: '#fff',
//   },
// });











// TaskOverViewScreen.jsx This is changing code TaskOverViewScreen.jsx page
import React, {useState} from 'react';
import {
  View,
  Text,
  StatusBar,
  StyleSheet,
  TextInput,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import StatusCard from '../../Components/TaskOverViewComponent/StatusCard';
import Feather from 'react-native-vector-icons/Feather';
import Ionicons from 'react-native-vector-icons/Ionicons';
import ClientCard from '../../Components/TaskOverViewComponent/ClientCard';
import {colors} from '../../Constants/colors';
import {useNavigation} from '@react-navigation/native';



const TaskOverViewScreen = () => {
  const [search, setSearch] = useState ('');
  const [clientsData, setClientsData] = useState ([]);

  const navigation = useNavigation ();

  const lastId = clientsData.length > 0
    ? Math.max (...clientsData.map (client => client.orderNumber || 0))
    : 0;

  // const handleTaskForm = () => navigation.navigate ('TaskFormScreen'); // ✅ screen must be declared in the Stack.Navigator

  const handleTaskForm = () => {
    navigation.navigate ('TaskFormScreen', {
      lastId,
      addClient: newClient => setClientsData (prev => [...prev, newClient]),
    });
  };

  const totalTasks = clientsData.length;
  const inProgressCount = clientsData.filter (
    item => item.status === 'InProgress'
  ).length;
  const pendingCount = clientsData.filter (item => item.status === 'Pending')
    .length;
  const highPriorityCount = clientsData.filter (
    item => item.status === 'Deferred'
  ).length;

  return (
    <LinearGradient
      colors={[colors.backScreenGradient1, colors.backScreenGradient2]} // White to light blue gradient
      start={{x: 0, y: 1}} // Gradient starts at top-left
      end={{x: 1, y: 1}} // Gradient ends at bottom-right
      style={[styles.gradientContainer, {padding: 16}]}
    >
      <StatusBar backgroundColor={colors.secondary} barStyle="light-content" />

      <View style={styles.viewContainer}>
        {/* Title */}
        <Text style={styles.title}>Task Overviews</Text>

        {/* Status Cards */}
        <View style={styles.statusContainer}>
          <StatusCard
            // value="213"
            value={totalTasks.toString ()}
            label="Total Tasks"
            color={{bg: colors.lightPurple}}
            icon="user-check"
            iconLib="feather"
            gradientColors={[
              colors.firstIconGradient1,
              colors.firstIconGradient2,
            ]}
          />
          <StatusCard
            // value="1"
            value={inProgressCount.toString ()}
            label="In Progress"
            color={{bg: colors.lightYellow}}
            icon="spinner"
            iconLib="fontawesome"
            gradientColors={[
              colors.secondIconGradient1,
              colors.secondIconGradient2,
            ]}
          />
          <StatusCard
            // value="0"
            value={pendingCount.toString ()}
            label="Pending"
            color={{bg: colors.lightBlue}}
            icon="clock-fast"
            iconLib="material"
            gradientColors={[
              colors.thirdIconGradient1,
              colors.thirdIconGradient2,
            ]}
          />
          <StatusCard
            // value="1"
            value={highPriorityCount.toString ()}
            label="High Priority"
            color={{bg: colors.lightRed}}
            icon="star-fill"
            iconLib="octicons"
            gradientColors={[
              colors.fourthIconGradient1,
              colors.fourthIconGradient2,
            ]}
          />
        </View>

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
          </View>

          <TouchableOpacity style={styles.button} onPress={handleTaskForm}>
            <Feather name="plus" color={colors.white} size={28} />
          </TouchableOpacity>
        </View>

        {/* Client List only name */}
        {/* <ScrollView style={styles.container}>
            {clientsData
              .filter (item =>
                item.name.toLowerCase ().includes (search.toLowerCase ())
              )
              .map ((client, idx) => <ClientCard key={idx} client={client} />)}
          </ScrollView> */}

        {/* Client List by id and name */}
        {/* <ScrollView style={styles.container}>
          {clientsData
            .filter (item => {
              const query = search.toLowerCase ();
              return (
                item.name.toLowerCase ().includes (query) || // ✅ search by name
                item.id.toLowerCase ().includes (query) // ✅ search by id
              );
            })
            .map ((client, idx) => <ClientCard key={idx} client={client} />)}
        </ScrollView> */}

        {/* Client List by id and name, Validation empty data not found*/}
        <ScrollView style={styles.container}>
          {(() => {
            try {
              const filtered = clientsData.filter (item => {
                const query = search.toLowerCase ();
                return (
                  item.name.toLowerCase ().includes (query) ||
                  item.id.toLowerCase ().includes (query)
                );
              });

              if (filtered.length === 0) {
                return (
                  <Text
                    style={{
                      textAlign: 'center',
                      fontWeight: '600',
                      marginTop: 20,
                      color: colors.purpleRed, 
                      fontSize: 15,
                    }}
                  >
                    🚫 No task data not found.
                  </Text>
                );
              }

              return filtered.map ((client, idx) => (
                <ClientCard key={idx} client={client} />
              ));
            } catch (error) {
              return (
                <Text
                  style={{textAlign: 'center', marginTop: 20, color: colors.purpleRed, fontSize: 20}}
                >
                  ⚠️ Something went wrong: {error.message}
                </Text>
              );
            }
          }) ()}
        </ScrollView>

      </View>
    </LinearGradient>
  );
};

export default TaskOverViewScreen;

const styles = StyleSheet.create ({
  gradientContainer: {
    flex: 1,
  },
  viewContainer: {
    flex: 1,
    padding: 13,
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
    backgroundColor: colors.white,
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
    width: 40,
    height: 40,
    backgroundColor: colors.purpleRed,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    marginLeft: 8,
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












