// import React, {useState} from 'react';
// import {ScrollView, View, Alert, StatusBar} from 'react-native';
// import {useNavigation, useRoute} from '@react-navigation/native';

// import TaskNameInput from '../../Components/ViewTaskFormComponent/TaskNameInput';
// import ParentDropdown from '../../Components/ViewTaskFormComponent/ParentDropdown';
// import DateTimePickerField
//   from '../../Components/ViewTaskFormComponent/DateTimePickerField';
// import DueDateTimePickerField
//   from '../../Components/ViewTaskFormComponent/DueDateTimePickerField';
// import PriorityDropdown
//   from '../../Components/ViewTaskFormComponent/PriorityDropdown';
// import TaskStatusDropdown
//   from '../../Components/ViewTaskFormComponent/TaskStatusDropdown';
// import DescriptionInput
//   from '../../Components/ViewTaskFormComponent/DescriptionInput';
// import ReminderButton from '../../Components/ViewTaskFormComponent/ReminderButton';
// import AttachmentUploader
//   from '../../Components/ViewTaskFormComponent/AttachmentUploader';
// import AssignedUserDropdown
//   from '../../Components/ViewTaskFormComponent/AssignedUserDropdown';
// import TeamDropdown from '../../Components/ViewTaskFormComponent/TeamDropdown';
// import EditButton from '../../Components/ViewTaskFormComponent/EditButton';

// import {colors} from '../../Constants/colors';

// import DocumentPicker from 'react-native-document-picker';

// const ViewTaskForm = () => {
//   const [taskName, setTaskName] = useState ('');
//   const [selectedParent, setSelectedParent] = useState (null);
//   const [startDateTime, setStartDateTime] = useState (new Date ());
//   const [endDateTime, setEndDateTime] = useState (new Date ());
//   const [priority, setPriority] = useState ('Low');
//   const [taskStatus, setTaskStatus] = useState ('InProgress');
//   const [selectedFile, setSelectedFile] = useState (null);
//   const [assignedUser, setAssignedUser] = useState (null);
//   const [assignedTeam, setAssignedTeam] = useState (null);
//   const [description, setDescription] = useState ('');

//   const [errors, setErrors] = useState({});


//   const route = useRoute();
//   const navigation = useNavigation();
//   const {addClient, lastId} = route.params;  // ✅ callback from parent

//   const pickAttachment = async () => {
//     try {
//       const result = await DocumentPicker.pickSingle ({
//         type: DocumentPicker.types.allFiles,
//       });
//       console.log ('Selected file:', result);
//       setSelectedFile (result); // Save the file to state
//     } catch (err) {
//       if (DocumentPicker.isCancel (err)) {
//         console.log ('User cancelled file picker');
//       } else {
//         console.error ('File picker error:', err);
//         Alert.alert ('Error', 'Unable to pick file.');
//       }
//     }
//   };

//   const handleEdit = () => {

//        // popup error message
//     if (!taskName || !selectedParent || !description) {
//         Alert.alert("⚠️ Please fill the required fields: Task Name, Parent, Description.");
//       return; // stop saving
//     }

//     // Validate form inputs
//     let newErrors = {};
//     if (!taskName.trim()) newErrors.taskName = 'Name is required';
//     if (!selectedParent) newErrors.selectedParent = 'Parent is required';
//     if (!description.trim()) newErrors.description = 'Description is required';
//     setErrors(newErrors);

//     if (Object.keys (newErrors).length > 0) {
//       setErrors (newErrors);
//       return; // stop saving
//     }


   

  
//   // ✅ ID Generator
//   const newIdNumber = lastId + 1;
//   const formattedOrder = newIdNumber.toString().padStart(3, '0'); // 👈 Order number only

//   const newClient = {
//     id: 'INFY/CLIENT/' + formattedOrder,
//     orderNumber: formattedOrder,   // 👈 keep numeric part separately if you want
//     name: taskName,
//     parent: selectedParent,
//     parentname: 'Unknown',
//     status: taskStatus,
//     priority: priority,
//     type: 'B2C',
//     created: new Date().toDateString(),
//     updated: new Date().toDateString(),
//     creator: 'Current User',
//   };

//   console.log('Generated Order Number:', formattedOrder); // ✅ Prints only 0001, 0002...
//   console.log('Generated Client ID:', newClient.id);      // ✅ Prints INFY/CLIENT/0001

//   addClient(newClient);
//   navigation.goBack();
// };

//     // console.log('📌 Form Data:', clientData);

//     // // You can now send this `clientData` to API, AsyncStorage, Redux, etc.
//     // Alert.alert('Task Saved!', JSON.stringify(clientData, null, 2));
//   // };

//   return (
//     <ScrollView contentContainerStyle={{padding: 16}}>
//       <StatusBar backgroundColor={colors.secondary} barStyle="light-content" />
//       <View>
//         <TaskNameInput value={taskName} onChangeText={setTaskName} error={errors.taskName} />
//       </View>
//       <View>
//         <ParentDropdown
//           value={selectedParent}
//           onChange={val => setSelectedParent (val)} // ✅ Make sure this function is passed
//           error={errors.selectedParent}
//         />
//       </View>
//       <View>
//         <DateTimePickerField
//           // label="Start Date & Time"
//           value={startDateTime}
//           onChange={setStartDateTime}
//         />
//       </View>
//       <View>
//         <DueDateTimePickerField
//           // label="Due Date & Time"
//           value={endDateTime}
//           onChange={setEndDateTime}
//         />
//       </View>
//       <View>
//         <PriorityDropdown
//           value={priority}
//           onChange={val => setPriority (val)} // ✅ Make sure this function is passed
//         />
//       </View>
//       <View>
//         <TaskStatusDropdown
//           value={taskStatus}
//           onChange={val => setTaskStatus (val)}
//         />
//       </View>
//       <View>
//         <DescriptionInput value={description} onChange={setDescription} error={errors.description} />
//       </View>
//       <View>
//         <ReminderButton />
//       </View>
//       <View>
//         {/* 🔗 Connect uploader with file picker */}
//         <AttachmentUploader onPress={pickAttachment} />

//         {/* 📝 Optional: Display picked file name */}
//         {selectedFile &&
//           <Text style={{marginTop: 8, color: '#006600'}}>
//             Selected: {selectedFile.name}
//           </Text>}
//       </View>
//       <View style={{padding: 0}}>
//         <AssignedUserDropdown
//           value={assignedUser}
//           onChange={val => setAssignedUser (val)}
//         />
//       </View>
//       <View style={{padding: 0}}>
//         <TeamDropdown
//           value={assignedTeam}
//           onChange={val => setAssignedTeam (val)}
//         />
//       </View>

//       <EditButton onPress={handleEdit} /> 
//     </ScrollView>
//   );
// };

// export default ViewTaskForm;











import React, {useState, useEffect} from 'react';
import {ScrollView, View, Text, TouchableOpacity, StyleSheet, Alert, StatusBar} from 'react-native';
import {useNavigation, useRoute} from '@react-navigation/native';

import Ionicons from 'react-native-vector-icons/Ionicons';

import TaskNameInput from '../../Components/ViewTaskFormComponent/TaskNameInput';
import ParentDropdown from '../../Components/ViewTaskFormComponent/ParentDropdown';
import DateTimePickerField
  from '../../Components/ViewTaskFormComponent/DateTimePickerField';
import DueDateTimePickerField
  from '../../Components/ViewTaskFormComponent/DueDateTimePickerField';
import PriorityDropdown
  from '../../Components/ViewTaskFormComponent/PriorityDropdown';
import TaskStatusDropdown
  from '../../Components/ViewTaskFormComponent/TaskStatusDropdown';
import DescriptionInput
  from '../../Components/ViewTaskFormComponent/DescriptionInput';
import ReminderButton from '../../Components/ViewTaskFormComponent/ReminderButton';
import AttachmentUploader
  from '../../Components/ViewTaskFormComponent/AttachmentUploader';
import AssignedUserDropdown
  from '../../Components/ViewTaskFormComponent/AssignedUserDropdown';
import TeamDropdown from '../../Components/ViewTaskFormComponent/TeamDropdown';
import EditButton from '../../Components/ViewTaskFormComponent/EditButton';

import {colors} from '../../Constants/colors';

import DocumentPicker from 'react-native-document-picker';

const ViewTaskForm = () => {
  const [taskName, setTaskName] = useState ('');
  const [selectedParent, setSelectedParent] = useState (null);
  const [startDateTime, setStartDateTime] = useState (new Date ());
  const [endDateTime, setEndDateTime] = useState (new Date ());
  const [priority, setPriority] = useState ('Low');
  const [taskStatus, setTaskStatus] = useState ('InProgress');
  const [selectedFile, setSelectedFile] = useState (null);
  const [assignedUser, setAssignedUser] = useState (null);
  const [assignedTeam, setAssignedTeam] = useState (null);
  const [description, setDescription] = useState ('');

  const [errors, setErrors] = useState({});


  const route = useRoute();
  const navigation = useNavigation();
  const {task, addClient, lastId} = route.params || {};  // ✅ callback from parent

  const pickAttachment = async () => {
    try {
      const result = await DocumentPicker.pickSingle ({
        type: DocumentPicker.types.allFiles,
      });
      console.log ('Selected file:', result);
      setSelectedFile (result); // Save the file to state
    } catch (err) {
      if (DocumentPicker.isCancel (err)) {
        console.log ('User cancelled file picker');
      } else {
        console.error ('File picker error:', err);
        Alert.alert ('Error', 'Unable to pick file.');
      }
    }
  };


   // ✅ Pre-fill if task is passed (edit/view mode)
  useEffect(() => {
    if (task) {
      setTaskName(task.name || "");
      setSelectedParent(task.parent || null);
      setPriority(task.priority || "Low");
      setTaskStatus(task.status || "InProgress");
      setDescription(task.description || "");
      setStartDateTime(task.startDate ? new Date(task.startDate) : new Date());
      setEndDateTime(task.dueDate ? new Date(task.dueDate) : new Date());
      setAssignedUser(task.assignedUser || null);
      setAssignedTeam(task.assignedTeam || null);
    }
  }, [task]);

  const handleEdit = () => {

       // popup error message
    // if (!taskName || !selectedParent || !description) {
    //     Alert.alert("⚠️ Please fill the required fields: Task Name, Parent, Description.");
    //   return; // stop saving
    // }

    let newClient;

    if (task) {
      // 👇 Update existing task
      newClient = {
        ...task,
        name: taskName,
        parent: selectedParent,
        priority,
        status: taskStatus,
        description,
        startDate: startDateTime,
        dueDate: endDateTime,
        assignedUser,
        assignedTeam,
        updated: new Date().toDateString(),
      };
    } else {
      // 👇 add new task
      newClient = {
        id: 'INFY/CLIENT/' + formattedOrder,
        orderNumber: formattedOrder,   // 👈 keep numeric part separately if you want
        name: taskName,
        parent: selectedParent,
        parentname: 'Unknown',
        status: taskStatus,
        priority: priority,
        type: 'B2C',
        created: new Date().toDateString(),
        updated: new Date().toDateString(),
        creator: 'Current User',
        startDate: startDateTime,
        dueDate: endDateTime,
        assignedUser,
        assignedTeam,
      };
    }

    addClient(newClient);
    navigation.goBack();
  };

   
  
//   // ✅ ID Generator
//   const newIdNumber = lastId + 1;
//   const formattedOrder = newIdNumber.toString().padStart(3, '0'); // 👈 Order number only

//   const newClient = {
//     id: 'INFY/CLIENT/' + formattedOrder,
//     orderNumber: formattedOrder,   // 👈 keep numeric part separately if you want
//     name: taskName,
//     parent: selectedParent,
//     parentname: 'Unknown',
//     status: taskStatus,
//     priority: priority,
//     type: 'B2C',
//     created: new Date().toDateString(),
//     updated: new Date().toDateString(),
//     creator: 'Current User',
//   };

//   console.log('Generated Order Number:', formattedOrder); // ✅ Prints only 0001, 0002...
//   console.log('Generated Client ID:', newClient.id);      // ✅ Prints INFY/CLIENT/0001

//   addClient(newClient);
//   navigation.goBack();
// };

//     // console.log('📌 Form Data:', clientData);

//     // // You can now send this `clientData` to API, AsyncStorage, Redux, etc.
//     // Alert.alert('Task Saved!', JSON.stringify(clientData, null, 2));
//   // };

  return (
    <ScrollView contentContainerStyle={{padding: 16}}>
      <StatusBar backgroundColor={colors.secondary} barStyle="light-content" />
      <View>
        <TaskNameInput value={taskName} onChangeText={setTaskName} error={errors.taskName} />
      </View>
      <View>
        <ParentDropdown
          value={selectedParent}
          onChange={val => setSelectedParent (val)} // ✅ Make sure this function is passed
          error={errors.selectedParent}
        />
      </View>
      <View>
        <DateTimePickerField
          // label="Start Date & Time"
          value={startDateTime}
          onChange={setStartDateTime}
        />
      </View>
      <View>
        <DueDateTimePickerField
          // label="Due Date & Time"
          value={endDateTime}
          onChange={setEndDateTime}
        />
      </View>
      <View>
        <PriorityDropdown
          value={priority}
          onChange={val => setPriority (val)} // ✅ Make sure this function is passed
        />
      </View>
      <View>
        <TaskStatusDropdown
          value={taskStatus}
          onChange={val => setTaskStatus (val)}
        />
      </View>
      <View>
        <DescriptionInput value={description} onChange={setDescription} error={errors.description} />
      </View>
      <View>
        <ReminderButton />
      </View>
      <View>
        {/* 🔗 Connect uploader with file picker */}
        <AttachmentUploader onPress={pickAttachment} />

        {/* 📝 Optional: Display picked file name */}
        {selectedFile &&
          <Text style={{marginTop: 8, color: '#006600'}}>
            Selected: {selectedFile.name}
          </Text>}
      </View>
      <View style={{padding: 0}}>
        <AssignedUserDropdown
          value={assignedUser}
          onChange={val => setAssignedUser (val)}
        />
      </View>
      <View style={{padding: 0}}>
        <TeamDropdown
          value={assignedTeam}
          onChange={val => setAssignedTeam (val)}
        />
      </View>

      {/* Save */}
      <TouchableOpacity style={styles.saveBtn} onPress={handleEdit}>
        <Text style={styles.saveBtnText}>{task ? "Update" : "Edit"}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

export default ViewTaskForm;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: "#fff" },
  saveBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 20,
    backgroundColor: colors.purpleRed,
    padding: 12,
    borderRadius: 10,
  },
  saveBtnText: {
    color: "#fff",
    fontSize: 16,
    marginLeft: 8,
    fontWeight: "600",
  },
});


