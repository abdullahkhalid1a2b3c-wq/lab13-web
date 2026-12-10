# Lab 13: Description Document — Book Dashboard App

**Course:** CS-344 Web Engineering  
**Instructor:** Ms. Ayesha Asif  
**Student:** Muhammad Abdullah Khalid (509741)  
**Section:** BESE-15B  
**Date:** 10.12.2026

---

## 1. Project Overview
This project implements a complete **Book Dashboard Application** as per the requirements of Lab 13. It demonstrates core React concepts including:
- Complex Object State Management
- Array of Objects Management (CRUD Operations)
- Global State sharing via Context API
- Conditional Rendering based on User Roles
- Component Composition and Modular Architecture

## 2. Component Breakdown & Architecture

### Section 1: Object State (`ProfileEditor.jsx`)
- Implements a single object state representing a user profile.
- Demonstrated immutable updates using the JavaScript spread operator.
- Features a **Live State Inspector** showing real-time JSON serialization of the state.

### Section 2 & Final Project: Arrays of Objects (`BookList.jsx`, `BookCard.jsx`, `EditForm.jsx`)
- Manages an array of book objects with realistic engineering literature.
- **CRUD Functionality**:
  - **Create**: Add new books with unique IDs.
  - **Read**: Display books in a grid with live search filtering.
  - **Update**: Inline editing form with field validation.
  - **Delete**: Filter-based deletion.
- **Role-Based Logic**:
  - `Admin`: Full permissions to Create, Update, and Delete.
  - `User`: Read-only view with restricted UI elements.

### Section 3: Global State & Context (`RoleContext.jsx`, `RoleSwitcher.jsx`)
- Utilizes `createContext` and `useContext` to share the `role` state across the entire component tree.
- `RoleSwitcher` allows seamless toggling between modes with immediate UI updates across all components.

## 3. Lab Review Questions & Answers

### Q1: Why do we use the spread operator when updating state?
The spread operator (`...obj`) is vital for **Immutability**. React relies on shallow reference equality (`Object.is`) to detect state changes. If we mutate an object directly, the reference stays the same, and React fails to trigger a re-render. The spread operator creates a new object reference. Additionally, it ensures that sibling properties are preserved when only a single field is being updated.

### Q2: What problems does `useContext` solve?
`useContext` primarily solves the problem of **Prop Drilling**. In deep component trees, passing data (like user roles or themes) through every intermediate component is tedious and error-prone. Context provides a "broadcast" mechanism where any component can "tune in" to the data it needs directly, regardless of its depth in the tree.

### Q3: What are the benefits of splitting state and logic into components?
1. **Separation of Concerns**: Each component has a single responsibility.
2. **Reusability**: Components like `BookCard` can be reused in different parts of the app.
3. **Performance**: Updates to one component's state don't cause unnecessary re-renders in unrelated components.
4. **Maintainability**: Smaller, focused files are easier to debug, test, and understand.

---

## 4. Technical Implementation Details
- **Tech Stack**: React 19 (Latest), Vite (Fast Build), Tailwind CSS 4 (Modern Styling).
- **Icons**: Lucide-React for accessible iconography.
- **Responsiveness**: Grid and Flexbox layouts ensure a fluid experience on all screen sizes.
- **State Pattern**: Functional updates `setBooks(prev => ...)` are used to ensure state consistency.

---
*End of Document*
