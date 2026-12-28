# TaskFlow – Todo List App

A modern, responsive, and interactive Todo List App built using **HTML5, CSS3, and Vanilla JavaScript**. It features a clean and user-friendly interface that helps you organize daily tasks, track your productivity, and manage your work efficiently. Tasks are automatically saved in the browser using Local Storage, so they remain available even after refreshing the page.

## Features

- **Add Tasks:** Quickly add new tasks to your list.
- **Edit Tasks:** Update existing tasks whenever needed.
- **Delete Tasks:** Remove individual tasks with a confirmation modal.
- **Mark as Completed:** Mark tasks as completed using checkboxes.
- **Task Filters:** View all, active, or completed tasks.
- **Task Statistics:** See total, completed, and remaining task counts in real time.
- **Clear Completed Tasks:** Remove all completed tasks after confirmation.
- **Dark Mode:** Switch between light and dark themes.
- **Local Storage:** Automatically save tasks and theme preferences in the browser.
- **Responsive Design:** Works on desktops, tablets, and mobile devices.
- **Confirmation Modal:** Helps prevent accidental deletion.

## Technologies Used

- **HTML5** – Structure and layout of the application.
- **CSS3** – Styling, Flexbox, Grid, animations, and responsive design.
- **Vanilla JavaScript** – Task functionality, event handling, and DOM manipulation.
- **LocalStorage** – Saving and retrieving tasks in the browser.

## Project Structure

```text
Todo-List-App/
│
├── index.html       # Main HTML structure
├── style.css        # Application styling
├── script.js        # Application functionality
└── README.md        # Project documentation
```

## 💾 Data Storage

TaskFlow uses the browser's **Local Storage** to persist data:

- Tasks are saved under the `tasks` key.
- Theme preferences are saved under the `taskflow-theme` key.
- Saved data remains available after refreshing or reopening the browser, provided browser storage has not been cleared.

**Note:** Data is stored locally in the browser. It is not synchronized across different devices or browsers.

## 📱 Responsive Design

TaskFlow is designed to provide a consistent experience across:

- Desktop computers
- Laptops
- Tablets
- Mobile phones

## 🧠 What I Learned

While building this project, I practiced:

- DOM manipulation.
- JavaScript functions.
- Event listeners.
- Arrays and objects.
- Array methods such as `push()`, `map()`, `find()`, and `filter()`.
- Creating and updating HTML elements with JavaScript.
- Local Storage (`setItem()` and `getItem()`).
- JSON methods (`JSON.stringify()` and `JSON.parse()`).
- Error handling using `try...catch`.
- CSS Flexbox and Grid.
- CSS variables and transitions.
- Responsive web design.
- Handling user input and validation.

## 🔮 Future Improvements

Possible enhancements for future versions include:

- [ ] Add task due dates and reminders.
- [ ] Add task priority levels (Low, Medium, High).
- [ ] Add search functionality.
- [ ] Add task categories.
- [ ] Add drag-and-drop task sorting.
- [ ] Add user authentication.
- [ ] Sync tasks with a cloud database.
- [ ] Add a notification system.
- [ ] Add task creation timestamps.

## 🤝 Contributing

Contributions, suggestions, and improvements are always welcome!

Feel free to fork this repository, make improvements, and submit a pull request.

## License

This project is open-source and available under the MIT License.

## 👨‍💻 Author

**Muhammad Muzzammil Ahmed**

- GitHub: https://github.com/MuzzammilAhmed3/Todo-List-App

---

⭐ If you like this project, consider giving this repository a star!

**Developed with ❤️ using HTML, CSS & JavaScript.**
