import { View, Text, StyleSheet, TextInput, FlatList, TouchableOpacity } from 'react-native';
import React from 'react';
import Task from '../../components/task';
import { useState, useEffect } from 'react';  
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useColorScheme } from 'react-native';

export default function App() {

  const [tasks, setTasks] = useState<{ text: string; completed: boolean; dueDate?: string}[]>([]);
  const [taskText, setTaskText] = useState('');
  const [addedAmount, setAddedAmount] = useState<number>(0);
  const [completedAmount, setCompletedAmount] = useState<number>(0);
  const colorScheme = useColorScheme();

  useEffect(() => {
    loadTasksFromStorage();
    loadPointsFromStorage();
  }, []);

  useEffect(() => {
    saveDataToStorage();
  }, [addedAmount, completedAmount, tasks]);

  const loadPointsFromStorage = async () => {
    try {
      const storedAddedAmount = await AsyncStorage.getItem('addedAmount');
      const storedCompletedAmount = await AsyncStorage.getItem('completedAmount');
      if (storedAddedAmount) setAddedAmount(parseInt(storedAddedAmount));
      if (storedCompletedAmount) setCompletedAmount(parseInt(storedCompletedAmount));
    } catch (error) {
      console.error('Error loading points from AsyncStorage:', error);
    }
  };

  const loadTasksFromStorage = async () => {
    try {
      const storedTasks = await AsyncStorage.getItem('tasks');
      if (storedTasks) setTasks(JSON.parse(storedTasks));
    } catch (error) {
      console.error('Error loading tasks from AsyncStorage:', error);
    }
  };

  const saveDataToStorage = async () => {
    try {
      await AsyncStorage.setItem('tasks', JSON.stringify(tasks));
      await AsyncStorage.setItem('addedAmount', addedAmount.toString());
      await AsyncStorage.setItem('completedAmount', completedAmount.toString());
    } catch (error) {
      console.error('Error saving data to AsyncStorage:', error);
    }
  };

  const AddTask = () => {
    if (taskText.trim() !== '') {
      setTasks([...tasks, { text: taskText, completed: false, dueDate: '' }]);
      setAddedAmount(addedAmount + 1);
      setTaskText('');
    }
  };

  const deleteTask = (index: number) => {
    const updatedTasks = tasks.filter((_, i) => i !== index);
    setTasks(updatedTasks);
  };

  const TaskCompletion = (index: number) => {
    const updatedTasks = tasks.map((task, i) => {
      if (i === index) {
        return { ...task, completed: !task.completed };
      }
      return task;
    });

    const taskCompleted = updatedTasks[index].completed;
    if (taskCompleted) {
      setCompletedAmount(completedAmount + 1);
    } else {
      setCompletedAmount(completedAmount - 1);
    }

    setTasks(updatedTasks);
  };

  const updateDueDate = (index: number, newDate: string) => {
    const updatedTasks = tasks.map((task, i) => {
      if (i === index) {
        return { ...task, dueDate: newDate };
      }
      return task;
    });
    setTasks(updatedTasks);
  };

  return (
    <View style={[styles.container, styles[colorScheme || 'light']]}>
      <View style={styles.header}>
        <Text style={styles.SectionTitle}>Tasks</Text>
        <Text style={styles.statsText}>Tasks Added: {addedAmount}</Text>
        <Text style={styles.statsText}>Tasks Completed: {completedAmount}</Text>
      </View>

      <FlatList
        data={tasks}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item, index }) => (
          <Task
            text={item.text}
            completed={item.completed}
            dueDate={item.dueDate}
            onDelete={() => deleteTask(index)}
            onComplete={() => TaskCompletion(index)}
            onUpdateDueDate={(newDate: string) => updateDueDate(index, newDate)}
          />
        )}
        contentContainerStyle={styles.flatList}
      />

      <View style={[styles.inputContainer, { backgroundColor: colorScheme === 'dark' ? '#333' : '#fff' }]}>
      <TextInput
          style={[styles.input, { backgroundColor: colorScheme === 'dark' ? '#444' : '#fff' }]} // Adjust background color based on theme
          placeholder="Add a new task..."
          value={taskText}
          onChangeText={setTaskText}
        />
        <TouchableOpacity onPress={AddTask} style={styles.circularButton}>
          <Text style={styles.buttonText}>+</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  light: {
    backgroundColor: '#f5f5f5',
    color: '#333',
  },
  dark: {
    backgroundColor: '#222',
    color: '#ddd',
  },
  container: {
    flex: 1,
    paddingTop: 40,
    paddingHorizontal: 20,
  },
  header: {
    marginBottom: 20,
  },
  SectionTitle: {
    fontSize: 30,
    fontWeight: '600',
    color: '#333',
  },
  statsText: {
    fontSize: 16,
    color: '#888',
    marginTop: 5,
  },
  flatList: {
    marginBottom: 80,
  },
  inputContainer: {
    flexDirection: 'row',
    padding: 12,
    backgroundColor: '#fff',
    borderRadius: 30,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { height: 2, width: 0 },
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    alignItems: 'center',
  },
  input: {
    flex: 1,
    height: 45,
    borderColor: '#ddd',
    borderWidth: 1,
    borderRadius: 25,
    paddingLeft: 15,
    fontSize: 16,
  },
  circularButton: {
    backgroundColor: '#007bff',
    padding: 15,
    borderRadius: 25,
    marginLeft: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
