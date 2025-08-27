// // TaskFormScreen.jsx This is working code TaskFormScreen.jsx page
// import React, {useState} from 'react';
// import {ScrollView, View, Alert, StatusBar} from 'react-native';
// import {useNavigation, useRoute} from '@react-navigation/native';

// import TaskNameInput from '../../Components/TaskFormComponent/TaskNameInput';
// import ParentDropdown from '../../Components/TaskFormComponent/ParentDropdown';
// import DateTimePickerField
//   from '../../Components/TaskFormComponent/DateTimePickerField';
// import DueDateTimePickerField
//   from '../../Components/TaskFormComponent/DueDateTimePickerField';
// import PriorityDropdown
//   from '../../Components/TaskFormComponent/PriorityDropdown';
// import TaskStatusDropdown
//   from '../../Components/TaskFormComponent/TaskStatusDropdown';
// import DescriptionInput
//   from '../../Components/TaskFormComponent/DescriptionInput';
// import ReminderButton from '../../Components/TaskFormComponent/ReminderButton';
// import AttachmentUploader
//   from '../../Components/TaskFormComponent/AttachmentUploader';
// import AssignedUserDropdown
//   from '../../Components/TaskFormComponent/AssignedUserDropdown';
// import TeamDropdown from '../../Components/TaskFormComponent/TeamDropdown';
// import SaveButton from '../../Components/TaskFormComponent/SaveButton';

// import {colors} from '../../Constants/colors';

// import DocumentPicker from 'react-native-document-picker';

// const TaskForm = () => {
//   const [taskName, setTaskName] = useState ('');
//   const [selectedParent, setSelectedParent] = useState (null);
//   const [startDateTime, setStartDateTime] = useState (new Date ());
//   const [endDateTime, setEndDateTime] = useState (new Date ());
//   const [priority, setPriority] = useState ('Low');
//   const [taskStatus, setTaskStatus] = useState ('InProgress');
//   const [description, setDescription] = useState ('');
//   const [selectedFile, setSelectedFile] = useState ('');
//   const [assignedUser, setAssignedUser] = useState ([]);
//   const [assignedTeam, setAssignedTeam] = useState ('');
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

//   const handleSubmit = () => {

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
//     created: new Date().toDateString(),
//     updated: new Date().toDateString(),
//     creator: 'Current User',
//   };

//   console.log('Generated Order Number:', formattedOrder); // ✅ Prints only 0001, 0002...
//   console.log('Generated Client ID:', newClient.id);      // ✅ Prints INFY/CLIENT/0001

//   addClient(newClient);
//   navigation.goBack();


// };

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

//       <SaveButton onPress={handleSubmit} />
//     </ScrollView>
//   );
// };

// export default TaskForm;






//   TaskFormScreen.jsx    This is changed code TaskFormScreen.jsx
import React, {useState} from 'react';
import {ScrollView, View, Alert, StatusBar} from 'react-native';
import {useNavigation, useRoute} from '@react-navigation/native';

import TaskNameInput from '../../Components/TaskFormComponent/TaskNameInput';
import ParentDropdown from '../../Components/TaskFormComponent/ParentDropdown';
import DateTimePickerField
  from '../../Components/TaskFormComponent/DateTimePickerField';
import DueDateTimePickerField
  from '../../Components/TaskFormComponent/DueDateTimePickerField';
import PriorityDropdown
  from '../../Components/TaskFormComponent/PriorityDropdown';
import TaskStatusDropdown
  from '../../Components/TaskFormComponent/TaskStatusDropdown';
import DescriptionInput
  from '../../Components/TaskFormComponent/DescriptionInput';
import ReminderButton from '../../Components/TaskFormComponent/ReminderButton';
import AttachmentUploader
  from '../../Components/TaskFormComponent/AttachmentUploader';
import AssignedUserDropdown
  from '../../Components/TaskFormComponent/AssignedUserDropdown';
import TeamDropdown from '../../Components/TaskFormComponent/TeamDropdown';
import SaveButton from '../../Components/TaskFormComponent/SaveButton';

import {colors} from '../../Constants/colors';

import DocumentPicker from 'react-native-document-picker';

const TaskForm = () => {
  const [taskName, setTaskName] = useState ('');
  const [selectedParent, setSelectedParent] = useState (null);
  const [startDateTime, setStartDateTime] = useState (new Date ());
  const [endDateTime, setEndDateTime] = useState (new Date ());
  const [priority, setPriority] = useState ('Low');
  const [taskStatus, setTaskStatus] = useState ('InProgress');
  const [description, setDescription] = useState ('');
  const [selectedFile, setSelectedFile] = useState ('');
  const [assignedUser, setAssignedUser] = useState ([]);
  const [assignedTeam, setAssignedTeam] = useState ('');
  const [errors, setErrors] = useState({});

  const route = useRoute();
  const navigation = useNavigation();
  const {addClient, lastId} = route.params;  // ✅ callback from parent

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

  const handleSubmit = () => {

       // popup error message
    if (!taskName || !selectedParent || !description) {
        Alert.alert("⚠️ Please fill the required fields: Task Name, Parent, Description.");
      return; // stop saving
    }

    // Validate form inputs
    let newErrors = {};
    if (!taskName.trim()) newErrors.taskName = 'Name is required';
    if (!selectedParent) newErrors.selectedParent = 'Parent is required';
    if (!description.trim()) newErrors.description = 'Description is required';
    setErrors(newErrors);

    if (Object.keys (newErrors).length > 0) {
      setErrors (newErrors);
      return; // stop saving
    }

  
  // ✅ ID Generator
  const newIdNumber = lastId + 1;
  const formattedOrder = newIdNumber.toString().padStart(3, '0'); // 👈 Order number only

  const newClient = {
    id: 'INFY/CLIENT/' + formattedOrder,
    orderNumber: formattedOrder,   // 👈 keep numeric part separately if you want
    name: taskName,
    parent: selectedParent,
    parentname: 'Unknown',
    status: taskStatus,
    priority: priority,
    created: new Date().toDateString(),
    updated: new Date().toDateString(),
    creator: 'Current User',
  };

  console.log('Generated Order Number:', formattedOrder); // ✅ Prints only 0001, 0002...
  console.log('Generated Client ID:', newClient.id);      // ✅ Prints INFY/CLIENT/0001

  addClient(newClient);
  navigation.goBack();


};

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

      <SaveButton onPress={handleSubmit} />
    </ScrollView>
  );
};

export default TaskForm;




