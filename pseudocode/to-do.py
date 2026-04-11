# To-Do List Pseudocode

def todoList():
    taskArray = []  # creates an empty array which tasks can then be added to

    if calendarButton is pressed:
        #array for the calendar
        calendarView = [[date1, [task1, task2]],
                    [date2, [task3, task4]]]

        for row in taskArray:
            task = row[0]
            date = row[1]
            status = row[2]

            calendarView[date].append(task + " - " + status) #appends tasks with dates to the calendar

        print(calendarView)  # prints the calendar 

    elif addButton is pressed:
        rowTask = input("Enter Task to Add: ")
        rowDeadline = input("Enter Deadline for the task: ")
        rowCompleted = False  # sets the task as incomplete as I am assuming the new task is incomplete

        taskArray.append([rowTask, rowDeadline, rowCompleted])

    elif completeButton is pressed:
        # User enters the task they want to mark as complete
        taskComplete = input("Enter the complete task name: ")

        for row in taskArray:
            if row[0] == taskComplete:
                row[2] = row[2].opposite()  # updates the array to change its completeness

    elif deleteButton is pressed:
        # User enters the task they want to delete
        taskDelete = input("Enter the task to delete: ")

        for row in taskArray:
            if row[0] == taskDelete:
                taskArray.delete(row)  # deletes the row from the array

    elif sortButton is pressed:
        taskArray.sort()
    
    else:
        predictTask()
