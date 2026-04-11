import React from 'react';
import { View, Text, Animated, StyleSheet } from 'react-native';
import { useState, useEffect } from 'react';


// XPBar component
const XPBar = ({ xp }) => {
  const [level, setLevel] = useState(1); //stores the current level
  const [progress] = useState(new Animated.Value(0)); //stores the progress of the XP bar

//function to calculate the progress of the XP bar
  const calculateProgress = () => {
    const newLevel = Math.floor(xp/10); // calculate the level based on XP
    const xpForCurrentLevel = newLevel * 10; // calculate xp needed for current level
    const xpForNextLevel = (newLevel + 1) * 10; // calculate xp needed for next level
    const progressPercentage = (xp - xpForCurrentLevel) / (xpForNextLevel - xpForCurrentLevel); // calculate progress percentage
    setLevel(newLevel); // update the level

    Animated.timing(progress, {
      toValue: progressPercentage,
      duration: 500,
      useNativeDriver: false,
    }).start();
  };


  //calculate progress everytimexp changes
  useEffect(() => {
    calculateProgress();
  }, [xp]);


  //displays the XP bar
  return (
    <View style={styles.xpSection}>
      <Text style={styles.xpLabel}>Level {level}</Text>
      <View style={styles.progressContainer}>
        <Animated.View style={[styles.progressBar,
            { width: progress.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] }) },
          ]}
        />
      </View>
      <Text style={styles.xpText}>Next Level:  {(level + 1) * 10} XP</Text>
      <Text style = {styles.xpText}>Current xp : {xp}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  xpSection: {
    width: '100%',
    marginBottom: 20,
  },
  xpLabel: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#4CAF50',
  },
  progressContainer: {
    width: '100%',
    height: 25,
    backgroundColor: '#e0e0e0',
    borderRadius: 15,
    overflow: 'hidden',
    marginTop: 5,
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#4CAF50',
    borderRadius: 15,
  },
  xpText: {
    fontSize: 14,
    color: '#777',
    marginTop: 5,
  },
});

export default XPBar;
