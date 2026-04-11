import React, { useState, useCallback } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, useColorScheme, ScrollView, TextInput } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';
import XPBar from '../../components/xpBar';

const Profile = () => {
  const [revisionPoints, setRevisionPoints] = useState(0);
  const [breakPoints, setBreakPoints] = useState(0);
  const [addedAmount, setAddedAmount] = useState<number>(0);
  const [completedAmount, setCompletedAmount] = useState<number>(0);
  const [totalXP, setTotalXP] = useState(0);

  const [pointsAchievement, setPointsAchievement] = useState(false);
  const [addTasksAchievement, setAddTasksAchievement] = useState(false);
  const colorScheme = useColorScheme();

  const [showStats, setShowStats] = useState(true);
  const [showAchievements, setShowAchievements] = useState(true);
  const [showActions, setShowActions] = useState(true);


  
  const [showSubjects, setShowSubjects] = useState(true); //stores dropdown menu state
  const [subjectInput, setSubjectInput] = useState('');//stores input of the task entered by the user
  const [subjects, setSubjects] = useState<{ name: string; points: number }[]>([]); // stores the subjects as an array


  const clearStorage = async () => {
    try {
      await AsyncStorage.clear();
      setRevisionPoints(0);
      setBreakPoints(0);
      setAddedAmount(0);
      setCompletedAmount(0);
      setTotalXP(0);
      setSubjects([]);
      console.log('Storage cleared!');
    } catch (error) {
      console.error('Error clearing storage:', error);
      alert('Failed to clear storage. Please try again.');
    }
  };

  //saves the subjects to storage
  const saveSubjectsToStorage = async (subjects: { name: string; points: number }[]) => {
    try {
      await AsyncStorage.setItem('userSubjects', JSON.stringify(subjects));
      setSubjects(subjects);
      console.log('Subjects saved:', subjects);
    } catch (error) {
      console.error('Failed to save subjects:', error);
    }
  };
//loads the subjects when the page is loaded
  const loadSubjects = async () => {
    try {
      const stored = await AsyncStorage.getItem('userSubjects');
      console.log('Stored subjects:', stored);
      if (stored) setSubjects(JSON.parse(stored));
    } catch (error) {
      console.error('Failed to load subjects:', error);
    }
  };

  const loadPointsFromStorage = async () => {
    try {
      const storedRevisionPoints = await AsyncStorage.getItem('revisionPoints');
      const storedBreakPoints = await AsyncStorage.getItem('breakPoints');
      const savedAddedAmount = await AsyncStorage.getItem('addedAmount');
      const savedCompletedAmount = await AsyncStorage.getItem('completedAmount');

      if (savedAddedAmount !== null) setAddedAmount(JSON.parse(savedAddedAmount));
      if (savedCompletedAmount !== null) setCompletedAmount(parseInt(savedCompletedAmount));
      if (storedRevisionPoints !== null) setRevisionPoints(JSON.parse(storedRevisionPoints));
      if (storedBreakPoints !== null) setBreakPoints(JSON.parse(storedBreakPoints));

      setTotalXP(
        (Number(storedRevisionPoints) || 0) +
        (Number(storedBreakPoints) || 0) +
        (Number(savedAddedAmount) || 0) +
        (Number(savedCompletedAmount) || 0)
      );

      if ((Number(storedRevisionPoints) || 0) >= 20) setPointsAchievement(true);
      if ((Number(savedAddedAmount) || 0) >= 5) setAddTasksAchievement(true);
    } catch (error) {
      console.error('Error loading points:', error);
      alert('Failed to load profile data.');
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadPointsFromStorage();
      loadSubjects();
      const interval = setInterval(() => {
        loadPointsFromStorage();
        loadSubjects();
      }, 1000);
      return () => clearInterval(interval);
    }, [])
  );

  return (
    <ScrollView style={[styles.container, colorScheme === 'dark' ? styles.dark : styles.light]}>
      <Text style={styles.sectionHeader}>👤 Profile Overview</Text>
      <XPBar xp={totalXP} />

      {/* Statistics Section */}
      <TouchableOpacity onPress={() => setShowStats(!showStats)}>
        <Text style={styles.dropdownHeader}>📊 Statistics {showStats ? '▲' : '▼'}</Text>
      </TouchableOpacity>
      {showStats && (
        <View style={styles.dropdownContent}>
          <Text style={styles.stat}>Revision Points: {revisionPoints}</Text>
          <Text style={styles.stat}>Break Points: {breakPoints}</Text>
          <Text style={styles.stat}>Tasks Added: {addedAmount}</Text>
          <Text style={styles.stat}>Tasks Completed: {completedAmount}</Text>
        </View>
      )}

      {/* Achievements Section */}
      <TouchableOpacity onPress={() => setShowAchievements(!showAchievements)}>
        <Text style={styles.dropdownHeader}>🏅 Achievements {showAchievements ? '▲' : '▼'}</Text>
      </TouchableOpacity>
      {showAchievements && (
        <View style={styles.dropdownContent}>
          <Text style={[styles.achievementTitle, pointsAchievement && styles.completedAchievement]}>
            🏆 Reach 20 Revision Points
          </Text>
          <Text style={[styles.achievementText, pointsAchievement && styles.completedText]}>
            {pointsAchievement
              ? '🎉 Congrats on earning this achievement! 🎉'
              : `You need ${20 - revisionPoints} more revision points.`}
          </Text>

          <Text style={[styles.achievementTitle, addTasksAchievement && styles.completedAchievement, { marginTop: 20 }]}>
            ✅ Add 5 Tasks
          </Text>
          <Text style={[styles.achievementText, addTasksAchievement && styles.completedText]}>
            {addedAmount >= 5
              ? '🎉 Congrats on earning this achievement! 🎉'
              : `Add ${5 - addedAmount} more tasks.`}
          </Text>
        </View>
      )}

      {/* Subjects Section */}

      {/*Dropdown menu for subjects*/}
      <TouchableOpacity onPress={() => setShowSubjects(!showSubjects)}>
        <Text style={styles.dropdownHeader}>📚 Subjects {showSubjects ? '▲' : '▼'}</Text>
      </TouchableOpacity>

      {showSubjects && (
        //Inpput field for adding subjects
        <View style={styles.dropdownContent}>
          <TextInput
            style={styles.input}
            placeholder="Enter subject"
            value={subjectInput}
            onChangeText={setSubjectInput}
          />
          <TouchableOpacity
          //Add Button
            style={styles.addButton}
            onPress={() => {
              if (subjectInput.trim()) {
                const updated = [...subjects, { name: subjectInput.trim(), points: 0 }];
                setSubjects(updated); // update state
                saveSubjectsToStorage(updated); // persist to AsyncStorage
                setSubjectInput(''); // clear input field
          
              }
            }}
          >
            {/*Add Button Text*/}
            <Text style={styles.clearText}>Add Subject</Text>
          </TouchableOpacity>

          {/*Iterates through the array to produce a list of subjects*/}
          {subjects.map((subject, index) => (
              <Text key={index} style={styles.stat}>
              • {subject.name} — {subject.points} pts
            </Text>
          ))}
        </View>
      )}

      {/* Actions Section */}
      <TouchableOpacity onPress={() => setShowActions(!showActions)}>
        <Text style={styles.dropdownHeader}>⚙️ Actions {showActions ? '▲' : '▼'}</Text>
      </TouchableOpacity>
      {showActions && (
        <View style={styles.dropdownContent}>
          <TouchableOpacity onPress={clearStorage} style={styles.clearButton}>
            <Text style={styles.clearText}>Clear Storage</Text>
          </TouchableOpacity>
        </View>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
  },
  light: {
    backgroundColor: '#f9f9f9',
  },
  dark: {
    backgroundColor: '#121212',
  },
  sectionHeader: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#4A4A4A',
  },
  dropdownHeader: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 24,
    marginBottom: 12,
    color: '#333',
  },
  dropdownContent: {
    paddingLeft: 10,
    paddingBottom: 10,
  },
  stat: {
    fontSize: 16,
    marginBottom: 6,
    color: '#555',
  },
  achievementTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#444',
  },
  achievementText: {
    fontSize: 14,
    color: '#777',
  },
  completedAchievement: {
    color: '#4CAF50',
  },
  completedText: {
    color: '#4CAF50',
    fontStyle: 'italic',
  },
  clearButton: {
    marginTop: 12,
    padding: 10,
    borderRadius: 8,
    backgroundColor: '#ccc',
    alignItems: 'center',
  },
  clearText: {
    fontWeight: 'bold',
    color: '#222',
  },
  input: {
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 6,
    padding: 10,
    marginBottom: 10,
    backgroundColor: '#fff',
    color: '#000',
  },
  addButton: {
    backgroundColor: '#a0c4ff',
    padding: 10,
    borderRadius: 6,
    alignItems: 'center',
    marginBottom: 10,
  },
});

export default Profile;
