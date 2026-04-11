
#set a custom preset
if setCustomPreset is pressed:
    presetName = input("What would you like to call this preset? ")
    presetReviseTime = input("How long would you like to revise for? ")
    presetBreakTime = input("How long would you like to break for? ")
    createButton(presetName,presetReviseTime,presetBreakTime)

#start the timer, input most likely a button in final code
if startButton is pressed:

    #asks the user for a subject, otherwise recommends one
    subjects = [[subject1,points1],[subject2,points2]]
    subject = input("Enter subject that you want to revise: ")
    if subject == "":
        subjects.sort(reverse)
        print("You should revise",subjects[0][0])

    #starts timer with custom preset
    if customPreseButton is pressed:
        isRevising = True
        startTimer(presetReviseTime,presetBreakTime)
    
    #starts timer with set preset
    elif setPresetButton is pressed:
        isRevising = True:
        startTimer(25,5)
    
    #starts timer with custom time
    else:
        #inputs
        reviseTime = input("How long would you like to revise for? ")
        breakTime = input("How long would you like to break for? ")
        isRevising = True
        startTimer(reviseTime,breakTime)
    

#function which controls the timer lgic
def startTimer():
    # Checks if the user is Revising
    while isRevising == True:
        updateTimer(reviseTime)  # function to update the timer
        points = points + 1 #increments points by 1

        # when revision time has finished, start a break
        if secondsleft == 0:
            isRevising = False
            isBreaking = True

    while isBreaking == True:
        updateTimer(breakTime)  # function to update the timer

        # when break time has finished, finish revision session
        if secondsleft == 0:
            isBreaking = False
            isFinished = True

    # Checks if the user has finished their session
    if isFinished == True:
        store(points, extraStats)
        return(SummaryScreen) # end screen




