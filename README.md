# TaskFlow -- To-Do List App

A modern, responsive To-Do List Application built with **HTML5**, **CSS3**, and **Vanilla JavaScript**. TaskFlow helps you organize daily tasks with a clean interface and automatically saves your tasks in the browser using **LocalStorage**.

## Features

- **Add tasks** -- Create new tasks.
- **Edit tasks** -- Update task descriptions.
- **Delete tasks** -- Remove tasks you no longer need.
- **Complete tasks** -- Mark tasks as completed or active.
- **Filter tasks** -- View all, active, or completed tasks.
- **Task statistics** -- See total, completed, and remaining tasks.
- **Clear completed** -- Remove all completed tasks at once.
- **LocalStorage** -- Tasks remain saved after refreshing or reopening the browser.
- **Responsive design** -- Layout adapts to desktop and mobile screens.

## Built With

- HTML5
- CSS3
- Vanilla JavaScript
- Browser LocalStorage

## Project Structure

```text
Todo-List-App/
├── index.html
├── style.css
└── script.js
```

## How LocalStorage Works

TaskFlow stores the tasks array in the browser's LocalStorage. When tasks are added, edited, completed, or deleted, the app updates the saved data. When the page loads, it reads the saved data and displays the tasks again.

**Note:** LocalStorage is specific to the browser and device being used. Clearing browser data may remove saved tasks. This project does not sync tasks between devices.

## Usage

1.  Enter a task in the input field.
2.  Select **Add Task**.
3.  Use the checkbox to mark a task complete or active.
4.  Select **Edit** to change a task.
5.  Select **Delete** to remove a task.
6.  Use the **All**, **Active**, and **Completed** filters to organize the list.
7.  Select **Clear Completed** to remove completed tasks.

## Future Improvements

Ideas for future versions:

- Add due dates and reminders.
- Add task priorities.
- Add search functionality.
- Add dark and light themes.
- Add task categories.
- Add drag-and-drop task sorting.
- Add user authentication and cloud database storage.

## Contributing

Suggestions and improvements are welcome.

1.  Fork the repository.
2.  Create a branch for your change.
3.  Make and test your changes.
4.  Submit a pull request describing your improvement.

## License

This project is open source and available under the [MIT License](https://opensource.org/license/mit/).

---

**Made with ❤️ using HTML, CSS, and Vanilla JavaScript.**
