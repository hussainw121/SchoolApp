import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, TouchableWithoutFeedback, Keyboard } from 'react-native';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';

const CreatePresetScreen = () => {
  const [presetName, setPresetName] = useState('');
  const [reviseMinutes, setReviseMinutes] = useState('');
  const [breakMinutes, setBreakMinutes] = useState('');
  const router = useRouter();

  const handleSavePreset = () => {
    if (!presetName || !reviseMinutes || !breakMinutes) {
      alert('Please fill in all fields!');
      return;
    }

    // Send the preset back as navigation parameters
    router.push({
      pathname: '/(tabs)/timer',
      params: {
        name: String(presetName),
        revise: String(reviseMinutes),
        break: String(breakMinutes),
      },
    });
  };

  const handleDeletePreset = async () => {
    try {
      await AsyncStorage.removeItem('preset'); // Removes the preset from storage
      setPresetName('');
      setReviseMinutes('');
      setBreakMinutes('');
      router.push('/(tabs)/timer');
      alert('Preset deleted successfully');
    } catch (error) {
      console.error('Error deleting preset:', error);
      alert('Failed to delete preset.');
    }
  };

  return (
    <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
      <View style={styles.container}>
        <Text style={styles.title}>Create a New Preset</Text>

        <TextInput
          style={styles.input}
          placeholder="Preset Name"
          value={presetName}
          onChangeText={setPresetName}
        />
        <TextInput
          style={styles.input}
          placeholder="Revise Time (minutes)"
          keyboardType="numeric"
          value={reviseMinutes}
          onChangeText={setReviseMinutes}
        />
        <TextInput
          style={styles.input}
          placeholder="Break Time (minutes)"
          keyboardType="numeric"
          value={breakMinutes}
          onChangeText={setBreakMinutes}
        />

        <TouchableOpacity style={styles.button} onPress={handleSavePreset}>
          <Text style={styles.buttonText}>Save Preset</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.button, styles.deleteButton]} onPress={handleDeletePreset}>
          <Text style={styles.buttonText}>Delete Preset</Text>
        </TouchableOpacity>
      </View>
    </TouchableWithoutFeedback>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f4f4f4',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 30,
    color: '#333',
  },
  input: {
    height: 50,
    width: '100%',
    borderColor: '#ccc',
    borderWidth: 1,
    marginBottom: 15,
    paddingHorizontal: 15,
    borderRadius: 8,
    backgroundColor: '#fff',
    fontSize: 16,
    color: '#333',
  },
  button: {
    backgroundColor: '#007bff',
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderRadius: 8,
    marginBottom: 15,
    alignItems: 'center',
    width: '50%',
  },
  deleteButton: {
    backgroundColor: '#ff4d4d',
  },
  buttonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
});

export default CreatePresetScreen;
