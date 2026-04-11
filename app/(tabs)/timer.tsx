import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet,TouchableOpacity, ScrollView } from 'react-native';
import { useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { useLocalSearchParams } from 'expo-router';
import { Keyboard, TouchableWithoutFeedback } from 'react-native';
import { useColorScheme } from 'react-native'; // Import useColorScheme for theme detection
import { useFocusEffect } from '@react-navigation/native';
import { Picker } from '@react-native-picker/picker';



const Timer = () => {
  // state variables for user input and countdown timer
  const [inputMinutes, setInputMinutes] = useState(''); // stores user input for minutes
  const [inputSeconds, setInputSeconds] = useState(''); // stores user input for seconds
  const [secondsLeft, setSecondsLeft] = useState<number>(0);// stores the remaining time in seconds
  const [isBreak, setIsBreak] = useState(false); // stores if the user is currently on a break 
  const [hasStarted, setHasStarted] = useState(false); // stores if the timer has started
  const [inputBreakMinutes, setInputBreakMinutes] = useState(''); // stores user input for break minutes
  const [isPaused, setIsPaused] = useState(false); // stores pause state
  const preset_1_revise = 0.1; // preset1 revision time
  const preset_1_break = 10; // preset1 break time  
  const [preset_1_state, setpreset_1_state] = useState(false); // stores if preset1 is selected
  const [revisionPoints, setRevisionPoints] = useState(0); // stores the points
  const [breakPoints, setBreakPoints] = useState(0); // stores the points
  const [preset, setPreset] = useState<{ name: string, revise: number, break: number }>({ name: '', revise: 0, break: 0 }); //stores custom preset values
  const [customPresetState, setCustomPresetState] = useState(false); // stores if custom preset is selected
  const [streak, setStreak] = useState<number>(0); 
  const [lastLogin, setLastLogin] = useState<string | null>(null); 
  const streakLimit = 10000; // 10-second window for streak
  const colorScheme = useColorScheme(); // Get color scheme (light or dark)
  

  const [subjectList, setSubjectList] = useState<string[]>([]); // stores the subjects as an array
  const [selectedSubject, setSelectedSubject] = useState<string>(''); // stores the selected subject from the menu

  const [recommendedSubject, setRecommendedSubject] = useState<string>(''); // stores the recommended subject from the menu



  //fetches the subjects from storage when the page is loaded
  useFocusEffect(
    React.useCallback(() => {
      const fetchSubjects = async () => {
        try {
          const storedSubjects = await AsyncStorage.getItem('userSubjects');
          let parsedSubjects = [];

          //works out the least point subject
          if (storedSubjects) {
            parsedSubjects = JSON.parse(storedSubjects);
            setSubjectList(parsedSubjects);
          }
          if (parsedSubjects.length > 0) {
            const recommended = parsedSubjects.reduce((min: any, current: any) =>
              (current.points) < (min.points || 0) ? current : min
            );
            setRecommendedSubject(recommended.name); // Set the recommended subject state

          }
        } catch (error) {
          console.error('Error loading subjects:', error);
        }
      };
    
      fetchSubjects();
    }, [])
  );
  

  const params = useLocalSearchParams();
  const router = useRouter();

  const inputStyle = [
    styles.input,
    colorScheme === 'dark' && {
      backgroundColor: '#1e1e1e',
      color: '#fff',
      borderColor: '#555',
    },
  ];

//function to check the streak
 const checkStreak = async () => {
  try {
    //tries to retrieve the last streak and login time
    const storedStreak = await AsyncStorage.getItem('streak');
    const storedDate = await AsyncStorage.getItem('lastLogin');
    const timeNow = new Date().getTime(); // gets current time

    // only runs if the user has logged in before
    if (storedDate) {
      //calculates the difference between the current time and the last login time
      const lastLoginTime = new Date(storedDate).getTime();
      const diffInMs = timeNow - lastLoginTime;
      const diffInSeconds = diffInMs / 1000;  

      if (diffInSeconds < 10) {
        //streak continues
        const newStreak = (storedStreak ? parseInt(storedStreak) : 0) + 1;
        setStreak(newStreak);
        await AsyncStorage.setItem('streak', newStreak.toString());
        alert(`Streak Continued. Current streak: ${newStreak}`);
      } else {
        // streak should be reset
        setStreak(1);
        await AsyncStorage.setItem('streak', '1');
        alert(`Streak reset. Current streak: 1`);
      }
    } 
    else {
      // First-time login case
      await AsyncStorage.setItem('streak', '1');
      setStreak(1);
    }

    //Update the last login time to the current timestamp
    const currentTime = new Date().toISOString();
    await AsyncStorage.setItem('lastLogin', currentTime);
    setLastLogin(currentTime);

  } catch (error) {
    console.error('Failed to check streak:', error);
  }
};

//checks streak everytime the component is first mounted
useEffect(() => {
  checkStreak();
}, []);



  // save the preset to AsyncStorage
  const savePresetToStorage = async (presetData: { name: string, revise: number, break: number }) => {
    await AsyncStorage.removeItem('preset');
    console.log('Old preset removed from AsyncStorage');

    try {
      await AsyncStorage.setItem('preset', JSON.stringify(presetData));
      console.log('Preset saved to AsyncStorage:', presetData);
    } catch (error) {
      console.error('Error saving preset to AsyncStorage:', error);
    }
  };

    // Load the preset from AsyncStorage when the component mounts
  useEffect(() => {
    const loadPresetFromStorage = async () => {
      try {
        const savedPreset = await AsyncStorage.getItem('preset');
        if (savedPreset) {
          setPreset(JSON.parse(savedPreset));
        }
      } catch (error) {
        console.error('Error loading preset from AsyncStorage:', error);
      }
    };

    loadPresetFromStorage(); // Ensure the function is called
  }, []); // Add dependency array to avoid infinite loops

  // update the preset when receiving new parameters from navigation
  useEffect(() => {
    if (params.name && params.revise && params.break) {
      //takes the parameters from navigation and creates a variable from them
      const newPreset = {
        name: String(params.name),  
        revise: parseInt(String(params.revise), 10) * 60,  
        break: parseInt(String(params.break), 10) * 60,  
          }
    //only updates the preset if it is different
    if (
      newPreset.name !== preset.name ||
      newPreset.revise !== preset.revise ||
      newPreset.break !== preset.break
    ) {

      setPreset(newPreset); //set the preset
      savePresetToStorage(newPreset); // Save preset to AsyncStorage

      console.log('New preset received:', params);
    }
  }
  }, [params]);

  // Function to save points to AsyncStorage
  const savePointsToStorage = async (newPoints: number) => {

    if (isBreak) {
      try {
        await AsyncStorage.setItem('breakPoints', JSON.stringify(newPoints));
        console.log('Break Points saved:', newPoints);
      } catch (error) {
        console.error('Error saving points:', error);
        alert('Failed to save points. Please try again.');
      }
    }
    else if (!isBreak){
      try {
        await AsyncStorage.setItem('revisionPoints', JSON.stringify(newPoints));
        console.log('Points saved:', newPoints);
      } catch (error) {
        console.error('Error saving points:', error);
        alert('Failed to save points. Please try again.');
      }
    };
    }
 
    
 const updateSubjectPoints = async (subjectName: string) => {
      if (!subjectName) return; // skip if no subject is selected
      try {
        const storedData = await AsyncStorage.getItem('userSubjects');
        let userSubjects = storedData ? JSON.parse(storedData) : [];
    
        // find and update the correct subject's points
        const updatedSubjects = userSubjects.map(subject => {
          if (subject.name === subjectName) {
            return {
              ...subject, points: (subject.points) + 1,
            };
          }
          return subject;
        });
    
        await AsyncStorage.setItem('userSubjects', JSON.stringify(updatedSubjects));
        console.log(`Points updated for ${subjectName}`);
      } catch (error) {
        console.error('Error updating subject points in userSubjects:', error);
      }
    };
    



  const startCustomPreset = () => {
    setSecondsLeft(preset.revise); //starts the timer with the preset
    setIsBreak(false);
    setHasStarted(true); //Starts the timer
    setCustomPresetState(true); // set custom preset state to true
  }

  //function when preset1 is pressed
  const start_preset1 = () => {
    setpreset_1_state(true); // set preset1 state to true
    setSecondsLeft(preset_1_revise * 60);//starts the timer with the preset
    setIsBreak(false); 
    setHasStarted(true); //Starts the timer
  };

   // code that runs when the component is loaded, or whenever secondsLeft or isPaused changes
   useEffect(() => {
    let interval: NodeJS.Timeout | undefined; //stores the unique id of the interval to know which interval to perform a function on
    //starts the countdown by setting the interval
    if (secondsLeft > 0 && !isPaused) {  // only decrement if not paused and secondsLeft > 0 
      
      
      interval = setInterval(() => {
        setSecondsLeft((prev) => (prev ? prev - 1 : 0)); // decrement the timer by 1 second as long as its positive

        if (!isBreak) {
          const newRevisionPoints = revisionPoints + 1; // increment points by 1
          setRevisionPoints(newRevisionPoints); // set the new points value
          savePointsToStorage(newRevisionPoints);//save the updated points to AsyncStorage
          updateSubjectPoints(selectedSubject); // update the points for the selected subject
        }
        if (isBreak) {
          const newBreakPoints = breakPoints + 1; // increment points by 1
          setBreakPoints(newBreakPoints); // set the new points value
          savePointsToStorage(newBreakPoints);//save the updated points to AsyncStorage
        }
      
      }, 1000);// does this every second(1000ms)
    } 
    // runs when the timer has finished
    else if (secondsLeft === 0 && hasStarted) {
      clearInterval(interval);
      // if the user is not on a break then start one
      if (!isBreak) {
        // Start the break
        alert("Starting a break now");

        // Calculate break time depending on input/preset
        let breakTime = 0;
        const breakMinutes = parseInt(inputBreakMinutes, 10) || 0;
        if (breakMinutes) {
            breakTime = breakMinutes * 60 ;}
        else if (!breakMinutes && preset_1_state == true) {
            breakTime = preset_1_break * 60; // default to preset1 if preset1 is selected
        }
        else if (!breakMinutes && customPresetState == true) {
          breakTime = preset.break; // default to custom preset if custom preset is selected
        }
        else {
          breakTime = 300; // default to 5 minutes if empty
        }
        // set break time (default to 5 minutes if empty)
        setSecondsLeft(breakTime); 
        setIsBreak(true);

        
    
      } 
      //runs when the user is currently on a break
      else {
        // when break timer ends, reset everything
        alert("Break over.");
        setIsBreak(false);
        setSecondsLeft(0);
      }
    }

    // Cleanup function to clear the interval when component unmounts or when timer stops
    return () => clearInterval(interval);
  }, [secondsLeft,isPaused]);
  
  // Function to pause the timer
  const togglePause = () => {
    setIsPaused(!isPaused); // Toggle pause state
  };

  // Function to stop the timer
  const stopTimer = () => {
    setSecondsLeft(0);   // resets timer
    setIsBreak(false);   // ensures it's not in break mode
    setHasStarted(false); // mark timer as stopped
    setIsPaused(false);  // reset pause state
  };
  


  // Function to start the timer
  const startTimer = () => {
    // convert user input (minutes and seconds) into total seconds
    const totalMinutes = parseInt(inputMinutes, 10) || 0; // converts a string to decimal defaults to 0 if empty or invalid
    const totalSeconds = parseInt(inputSeconds, 10) || 0; // default to 0 if empty or invalid
    const totalTime = totalMinutes * 60 + totalSeconds; // convert everything into seconds

    // start the countdown only if the input is a valid number greater than 0
    if (totalTime > 0) {
      setSecondsLeft(totalTime);
      setIsBreak(false); // makes sure it's revision first
      setInputSeconds(''); // Clear the input field
      setInputMinutes(''); // Clear the input field
      setHasStarted(true); // Mark that the timer has started

    }
  };

    // function to format seconds into MM:SS format for display
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60); // Calculate remaining minutes
    var secs = seconds % 60; // Calculate remaining seconds
    if (secs < 10){
      const secs_add_zero = '0' + String(secs);
      return `${mins}:${secs_add_zero}`; //if secs is less than 10 then formats as MM:0S
    }
    else{
      return `${mins}:${secs}`; // Format as MM:SS, 
    }
  };
  const resetStreak = async () => {
    await AsyncStorage.setItem('streak', '0');
    setStreak(0);
    alert('Streak reset!');
  };
  const formatDate = (date: string) => {
    const options: Intl.DateTimeFormatOptions = {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    };
    const formattedDate = new Date(date).toLocaleDateString(undefined, options);
    return formattedDate;
  };

  return (
    <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
      <ScrollView style={[styles.container, colorScheme === 'dark' ? styles.dark : styles.light]}>
      <View style={styles.container2}>
      <View style={[styles.streakCard, colorScheme === 'dark' && styles.streakCardDark]}>
      <Text style={styles.streakHeader}>📈 Streak Progress</Text>
  <Text style={styles.streakInfo}>🔥 Current Streak: {streak} days</Text>
  <Text style={styles.streakInfo}>  📅 Last Login: {lastLogin ? formatDate(lastLogin) : 'First time login!'}</Text>
  <TouchableOpacity onPress={resetStreak} style={styles.resetButton}>
    <Text style={styles.resetButtonText}>Reset Streak</Text>
  </TouchableOpacity>
</View>


  <View style={{ marginTop: 15, padding: 10, backgroundColor: '#f0f0f0', borderRadius: 10 }}>
    <Text style={{ fontSize: 16, fontWeight: '600' }}>
      Recommended Subject: 📌 {recommendedSubject}
    </Text>
  </View>

        <Text style={styles.title}>
          {secondsLeft > 0 ? (isBreak ? "Break Time ⏳" : "Revision Timer 📖") : "Set Your Timer"}
        </Text>

        {!secondsLeft && !isBreak && (
          <>
            <TextInput
              style={inputStyle}
              placeholder="Minutes"
              keyboardType="numeric"
              value={inputMinutes}
              onChangeText={setInputMinutes}
            />
            <TextInput
              style={inputStyle}
              placeholder="Seconds"
              keyboardType="numeric"
              value={inputSeconds}
              onChangeText={setInputSeconds}
            />

            <Text style={styles.breakLabel}>Break Duration (Minutes):</Text>
            <TextInput
              style={inputStyle}
              placeholder="Break Minutes"
              keyboardType="numeric"
              value={inputBreakMinutes}
              onChangeText={setInputBreakMinutes}
              placeholderTextColor="#888"
            />

            <TouchableOpacity style={styles.primaryButton} onPress={startTimer}>
              <Text style={styles.buttonText}>Start Timer</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.primaryButton} onPress={start_preset1}>
              <Text style={styles.buttonText}>Preset 1</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.primaryButton} onPress={() => router.push('/(stack)/CreatePresetScreen')}>
              <Text style={styles.buttonText}>Create Preset</Text>
            </TouchableOpacity>

            {preset.name && preset.revise > 0 && preset.break > 0 && (
              <TouchableOpacity style={styles.primaryButton} onPress={startCustomPreset}>
                <Text style={styles.buttonText}>Start {preset.name}</Text>
              </TouchableOpacity>
            )}
          </>
        )}

        {hasStarted && (
          
          <>
          <View style={{ marginVertical: 20, width: '100%' }}>
          <Text style={{ fontSize: 16, fontWeight: '600', marginBottom: 8 }}>Select Subject:</Text>
          <View style={{
            borderWidth: 1,
            borderColor: '#ccc',
            borderRadius: 10,
            overflow: 'hidden',
            backgroundColor: colorScheme === 'dark' ? '#1e1e1e' : '#fff',
          }}>
            {/* Menu to select a subject */}
            <Picker
              selectedValue={selectedSubject}
              onValueChange={(itemValue) => setSelectedSubject(itemValue)}
              style={{ color: colorScheme === 'dark' ? '#fff' : '#000' }}
            >
              <Picker.Item label="Select a subject" value="" />
              {subjectList.map((subject, index) => (
                <Picker.Item key={index} label={subject.name} value={subject.name} />
              ))}
            </Picker>
          </View>
        </View>
            <Text style={styles.timerText}>{formatTime(secondsLeft)}</Text>
            <Text style={styles.pointsText}>Current Revision Points: {revisionPoints}</Text>
          </>
        )}

        {hasStarted && (
          <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.button} onPress={togglePause}>
              <Text style={styles.buttonText}>{isPaused ? "Resume" : "Pause"}</Text>
            </TouchableOpacity>

            <TouchableOpacity style={[styles.button, styles.stopButton]} onPress={stopTimer}>
              <Text style={styles.buttonText}>Stop</Text>
            </TouchableOpacity>
          </View>
        )}
        </View>
      </ScrollView>
    </TouchableWithoutFeedback>
  );
};

const styles = StyleSheet.create({
  
  container2: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  streakCard: {
    backgroundColor: '#f0f4ff',
    padding: 16,
    borderRadius: 16,
    marginBottom: 20,
    width: '100%',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  streakHeader: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 8,
    color: '#333',
  },
  streakInfo: {
    fontSize: 16,
    color: '#444',
    marginBottom: 4,
  },
  resetButton: {
    marginTop: 10,
    backgroundColor: '#ff6666',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 10,
  },
  resetButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
  
  light: {
    backgroundColor: '#fff',
    color: '#000',
  },
  dark: {
    backgroundColor: '#121212',
    color: '#fff',
  },
  container: {
    flex: 1,
    padding: 20,
  },
  streakText: {
    fontSize: 22,
    fontWeight: '600',
    color: '#4CAF50',
    marginBottom: 5,
  },
  dateText: {
    fontSize: 16,
    color: '#555',
    marginBottom: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#333',
    marginBottom: 20,
  },
  input: {
    height: 48,
    width: '80%',
    borderColor: '#aaa',
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 12,
    fontSize: 16,
    backgroundColor: '#fff',
    marginBottom: 10,
  },
  breakLabel: {
    fontSize: 16,
    fontWeight: '500',
    marginTop: 10,
    marginBottom: 5,
  },
  primaryButton: {
    backgroundColor: '#007bff',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 10,
    marginTop: 10,
    width: '80%',
    alignItems: 'center',
  },
  button: {
    backgroundColor: '#007bff',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginHorizontal: 10,
  },
  stopButton: {
    backgroundColor: '#ff4d4d',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  buttonContainer: {
    flexDirection: 'row',
    marginTop: 25,
  },
  timerText: {
    fontSize: 50,
    fontWeight: 'bold',
    color: '#222',
    marginTop: 30,
  },
  pointsText: {
    marginTop: 10,
    fontSize: 18,
    fontWeight: '500',
  },
  streakCardDark: {
    backgroundColor: '#1f1f1f',
    padding: 16,
    borderRadius: 16,
    marginBottom: 20,
    width: '100%',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  streakHeaderDark: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 8,
    color: '#fff',
  },
  streakInfoDark: {
    fontSize: 16,
    color: '#ccc',
    marginBottom: 4,
  },
  
});




export default Timer;

