# Profile Screen


#toggles dark mode
if darkmode is toggled:
    toggleDarkMode()

# Checks if the user wants to view their stats
if viewStatsButton is pressed:
     toggleShowStatistics()
     viewStatistics()

# Function to view the user's statistics
def viewStatistics():
     print("Points: " + points)
     revisionLogGraph()
     print("Other stats :" , otherStats)
     

# Array of achievements, which stores information about them
achievements = [
    [Achievement1, description1, status1, icon1, completiondate1],
    [Achievement2, description2, status2, icon2, completiondate2],
    [Achievement3, description3, status3, icon3, completiondate3]]


#checks if the user wants to view their achievements
if viewAchievementButtons is pressed:
    toggleViewAchievements()
    viewAchievements()

# Function to view the user's achievements
def viewAchievements():
    print("Hello" + name + profilepic)
    for achievement in achievements:
            if achievement[2] == True:
                print(achievement)
            else:
                # If the status of the achievement is false then it is outputted in a different format, eg grey
                achievement[3] = achievement[3].grey()
                print(achievement)


    
