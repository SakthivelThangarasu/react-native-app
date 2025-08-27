// // ClientCard.jsx This is working code ClientCard.jsx page
// import React from 'react';
// import {View, Text, StyleSheet} from 'react-native';
// import ActionMenu from '../../Components/TaskOverViewComponent/ActionMenu';
// import {clientCard, colors, priority, status} from '../../Constants/colors';

// export default function ClientCard({client}) {
//   const typeColors = {
//     B2C: clientCard.B2C,
//     B2B: clientCard.B2B,
//     Frenchises: clientCard.Frenchises,
//     Distributor: clientCard.Distributor,
//     Vendor: clientCard.Vendor,
//   };

//   const statusColors = {
//     New: status.New,
//     Pending: status.Pending,
//     InProgress: status.InProgress,
//     PartiallyCompleted: status.PartiallyCompleted,
//     Completed: status.Completed,
//     Deferred: status.Deferred,
//     Cancelled: status.Cancelled,
//   };

//   const priorityColors = {
//     Low: priority.Low,
//     Medium: priority.Medium,
//     High: priority.High,
//     Urgent: priority.Urgent,
//   };

//   return (
//     <View style={styles.card}>
//       <View style={styles.idRow}>
//         <Text style={styles.id}>{client.id}</Text>
//         <View style={styles.menuWrapper}>
//           <ActionMenu />
//         </View>
//       </View>
//       <View style={styles.infoRowContainer}>
//         <View style={styles.infoRow}>
//           <Text style={styles.label}>Name :</Text>
//           <Text style={styles.value}>{client.name}</Text>
//         </View>
//         <View style={styles.infoRow}>
//           <Text style={styles.label}>Parent :</Text>
//           <Text style={styles.value}>{client.parent}</Text>
//         </View>
//         <View style={styles.infoRow}>
//           <Text style={styles.label}>Parent Name :</Text>
//           <Text style={styles.value}>{client.parentname}</Text>
//         </View>
//         <View style={styles.infoRow}>
//           <Text style={styles.label}>Status :</Text>
//           <Text 
//             style={[
//               styles.value,
//               {
//                 backgroundColor: statusColors[client.status] || colors.cyan,
//                 color: colors.black,
//                 paddingHorizontal: 6,
//                 borderRadius: 5,
//               }
//             ]}
//           >
//             {client.status}
//           </Text>
//         </View>
//         <View style={styles.infoRow}>
//           <Text style={styles.label}>Priority :</Text>
//           <Text 
//             style={[
//               styles.value,
//               {
//                 backgroundColor: priorityColors[client.priority] || colors.cyan,
//                 color: colors.black,
//                 paddingHorizontal: 6,
//                 borderRadius: 5,
//               }
//             ]}
//           >
//             {client.priority}
//           </Text>
//         </View>
//         {/* <View style={styles.infoRow}>
//           <Text style={styles.label}>Type :</Text>
//           <Text
//             style={[
//               styles.value,
//               {
//                 backgroundColor: typeColors[client.type] || colors.cyan,
//                 color: colors.black,
//                 paddingHorizontal: 6,
//                 borderRadius: 5,
//               },
//             ]}
//           >
//             {client.type}
//           </Text>
//         </View> */}
//         <View style={styles.infoRow}>
//           <Text style={styles.label}>Created By :</Text>
//           <Text style={styles.value}>{client.creator}</Text>
//         </View>
//         <View style={styles.infoRow}>
//           <Text style={styles.label}>Assigned To :</Text>
//           <Text style={styles.value}>{client.creator}</Text>
//         </View>
//         <View style={styles.infoRow}>
//           <Text style={styles.label}>Created At :</Text>
//           <Text style={styles.value}>{client.created}</Text>
//         </View>
//         <View style={styles.infoRow}>
//           <Text style={styles.label}>Updated At :</Text>
//           <Text style={styles.value}>{client.updated}</Text>
//         </View>
//       </View>

//     </View>
//   );
// }

// const styles = StyleSheet.create ({
//   card: {
//     marginVertical: 5,
//     borderRadius: 10,
//     borderWidth: 1,
//     borderColor: colors.light,
//     elevation: 2,
//     backgroundColor: colors.white,
//   },
//   id: {
//     flex: 1,
//     fontSize: 15,
//     fontWeight: 'bold',
//     borderTopLeftRadius: 10,
//     borderTopRightRadius: 10,
//     padding: 5,
//     paddingLeft: 15,
//     color: colors.purpleRed,
//     backgroundColor: clientCard.backColor,
//   },
//   menuWrapper: {
//     position: 'absolute',
//     right: 10,
//     top: 1,
//     zIndex: 10,
//   },
//   infoRowContainer: {
//     marginVertical: 10,
//   },
//   infoRow: {
//     paddinghorizontal: 15,
//     flexDirection: 'row',
//     marginBottom: 4,
//   },
//   label: {
//     marginLeft: 15,
//     fontWeight: '600',
//     width: 120,
//     color: colors.black,
//   },
//   // value: {
//   //   flex: 1,
//   //   fontWeight: '600',
//   //   color: colors.pink,
//   //   width: 50,
//   // },
//   value: {
//     fontSize: 14,
//     fontWeight: '600',
//     color: colors.pink,
//     // paddingHorizontal: 8,
//     // paddingVertical: 2,
//     overflow: 'hidden', // Required to make background shape visible
//   },
// });








// ClientCard.jsx This is changed code ClientCard.jsx page
import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import ActionMenu from '../../Components/TaskOverViewComponent/ActionMenu';
import {clientCard, colors, priority, status} from '../../Constants/colors';

export default function ClientCard({client}) {
  const typeColors = {
    B2C: clientCard.B2C,
    B2B: clientCard.B2B,
    Frenchises: clientCard.Frenchises,
    Distributor: clientCard.Distributor,
    Vendor: clientCard.Vendor,
  };

  const statusColors = {
    New: status.New,
    Pending: status.Pending,
    InProgress: status.InProgress,
    PartiallyCompleted: status.PartiallyCompleted,
    Completed: status.Completed,
    Deferred: status.Deferred,
    Cancelled: status.Cancelled,
  };

  const priorityColors = {
    Low: priority.Low,
    Medium: priority.Medium,
    High: priority.High,
    Urgent: priority.Urgent,
  };

  return (
    <View style={styles.card}>
      <View style={styles.idRow}>
        <Text style={styles.id}>{client.id}</Text>
        <View style={styles.menuWrapper}>
          <ActionMenu />
        </View>
      </View>
      <View style={styles.infoRowContainer}>
        <View style={styles.infoRow}>
          <Text style={styles.label}>Name :</Text>
          <Text style={styles.value}>{client.name}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.label}>Parent :</Text>
          <Text style={styles.value}>{client.parent}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.label}>Parent Name :</Text>
          <Text style={styles.value}>{client.parentname}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.label}>Status :</Text>
          <Text 
            style={[
              styles.value,
              {
                backgroundColor: statusColors[client.status] || colors.cyan,
                color: colors.black,
                paddingHorizontal: 6,
                borderRadius: 5,
              }
            ]}
          >
            {client.status}
          </Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.label}>Priority :</Text>
          <Text 
            style={[
              styles.value,
              {
                backgroundColor: priorityColors[client.priority] || colors.cyan,
                color: colors.black,
                paddingHorizontal: 6,
                borderRadius: 5,
              }
            ]}
          >
            {client.priority}
          </Text>
        </View>
        {/* <View style={styles.infoRow}>
          <Text style={styles.label}>Type :</Text>
          <Text
            style={[
              styles.value,
              {
                backgroundColor: typeColors[client.type] || colors.cyan,
                color: colors.black,
                paddingHorizontal: 6,
                borderRadius: 5,
              },
            ]}
          >
            {client.type}
          </Text>
        </View> */}
        <View style={styles.infoRow}>
          <Text style={styles.label}>Created By :</Text>
          <Text style={styles.value}>{client.creator}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.label}>Assigned To :</Text>
          <Text style={styles.value}>{client.creator}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.label}>Created At :</Text>
          <Text style={styles.value}>{client.created}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.label}>Updated At :</Text>
          <Text style={styles.value}>{client.updated}</Text>
        </View>
      </View>

    </View>
  );
}

const styles = StyleSheet.create ({
  card: {
    marginVertical: 5,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.light,
    elevation: 2,
    backgroundColor: colors.white,
  },
  id: {
    flex: 1,
    fontSize: 14,
    fontWeight: 'bold',
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    padding: 5,
    paddingLeft: 15,
    color: colors.purpleRed,
    backgroundColor: clientCard.backColor,
  },
  menuWrapper: {
    position: 'absolute',
    right: 10,
    top: 1,
    zIndex: 10,
  },
  infoRowContainer: {
    marginVertical: 10,
  },
  infoRow: {
    paddinghorizontal: 15,
    flexDirection: 'row',
    marginBottom: 4,
  },
  label: {
    marginLeft: 14,
    fontWeight: '600',
    width: 120,
    color: colors.black,
  },
  // value: {
  //   flex: 1,
  //   fontWeight: '600',
  //   color: colors.pink,
  //   width: 50,
  // },
  value: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.pink,
    // paddingHorizontal: 8,
    // paddingVertical: 2,
    overflow: 'hidden', // Required to make background shape visible
  },
});

