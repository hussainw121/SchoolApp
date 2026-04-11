//importing the necessary components from react-native
import React from "react";
import {View, Text, StyleSheet} from "react-native";
import { TouchableOpacity } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useState } from 'react';
import { useColorScheme } from 'react-native'; //for dark mode support


//Task component
const Task = ({ text, onComplete,onDelete,completed,dueDate, onUpdateDueDate }) => {

  const colorScheme = useColorScheme(); //for dark mode support
  const [showDateSelecter, setShowDateSelecter] = useState(false); //stores whether to show the date picker or not
  
  const handleDateChange = (event, selectedDate) => {
    setShowDateSelecter(false); //hides the date picker
    if (selectedDate) {
      const formattedDate = selectedDate.toISOString().split('T')[0];  // formats date into YYYY-MM-DD
      onUpdateDueDate(formattedDate);  // passes the date to to_do.tsx
    }
  };


  let textStyle = styles.taskText; //Default style for the task text
  //Checks if the task is completed and changes the style accordingly
  if (completed == true) {
    textStyle = [styles.taskText, styles.completedText];
  }

  return (
    <View style={[styles.task, styles[colorScheme || 'light']]}>

      {/* Checkbox */}
      <TouchableOpacity onPress={onComplete} style={styles.checkbox}>
        {completed ? <Text>✔</Text> : <Text>⬜</Text>}
      </TouchableOpacity>
      
      {/* Task Text */}
      <View style={{ flex: 1 }}>
        <Text style={textStyle}>{text}</Text>

      {/* Display due date/option to add due date */}
      <TouchableOpacity onPress={() => setShowDateSelecter(true)}>
        <Text style={styles.dueDateText}>
          {dueDate ? `Due: ${dueDate}` : '+ Add Due Date'}
        </Text>
      </TouchableOpacity>

      {/* Date Picker */}
      {showDateSelecter && (
        <DateTimePicker
          value={dueDate ? new Date(dueDate) : new Date()}  // Use existing due date if available
          mode="date"
          display="default"
          onChange={handleDateChange}
        />
      )}
      </View>
      
      
      {/* Delete button */}
      <TouchableOpacity onPress={onDelete} style={styles.deleteButton}>
        <Text style={styles.deleteButtonText}>✖</Text>
      </TouchableOpacity>
    </View>
  );
};


//Styling
const styles = StyleSheet.create({
  light: {
    backgroundColor: '#fff',
    color: '#000',
  },
  dark: {
    backgroundColor: '#333',
    color: '#fff',
  },
  task: {
    backgroundColor: 'lightgrey',
    padding: 15,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  taskText: {
    fontSize: 18,
  },
  deleteButton: {
    backgroundColor: "#ff4d4d",
    borderRadius: 20,
    padding: 5,
    width: 30,
    height: 30,
    alignItems: "center",
    justifyContent: "center",
  },
  deleteButtonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
  completedText: {
    textDecorationLine: "line-through",
    color: "grey",
  },
  checkbox: {
    marginRight: 10,
  },
  dueDateText: {
    fontSize: 14,
    color: 'red',
    marginTop: 5,
  },
  addDueDate: {
    fontSize: 14,
    color: 'blue',
    marginTop: 5,
  }
});

//exporting the Task component
export default Task;