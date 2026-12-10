# BiblioAdmin — CS-344 Web Engineering Lab 13 (Book Dashboard App)

A React + Vite + Tailwind CSS application for **CS-344 Web Engineering — Lab 13: Book Dashboard App**, demonstrating object/array state management with the spread operator, global role management with `useContext`, and modular component design.

## Course & Student Details
- **Course:** CS-344 Web Engineering — Lab 13: Book Dashboard App
- **Student:** Muhammad Abdullah Khalid
- **Registration No:** 509741
- **Section:** BESE-15B
- **Instructor:** Ms. Ayesha Asif
- **Repository:** https://github.com/abdullahkhalid1a2b3c-wq/lab13-web

## Features Implemented
- **Section 1 (`ProfileEditor`):** Object state management (`name`, `age`, `roleTitle`) using immutable spread-operator updates (`{ ...prev, [field]: value }`) and a live JSON state inspector.
- **Section 2 (`BookList`):** Array-of-objects state management supporting live search/filtering, inline book creation with validation, deletion, and immutable inline updates.
- **Section 3 (`RoleContext` & `RoleSwitcher`):** Global role state (`admin` vs `user`) via React Context API (`useContext`) with an interactive segmented pill switcher in the header.
- **Final Project (`BookCard` & `EditForm`):** Responsive 2-column book grid with visual book spines, always-visible **Edit** and **Delete** controls in Admin mode, `"Read-Only"` badges in User mode, and inline card-to-form editing via `EditForm`.
- **Wrap-Up Review Questions (`WrapUpSection`):** Interactive numbered cards answering all 3 Lab 13 review questions (`...` spread operator, `useContext`, and component modularization).

## Setup Instructions

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev

# 3. Build for production
npm run build
```

## Tech Stack
- **Framework:** React 19
- **Build Tool:** Vite 8
- **Styling:** Tailwind CSS 4
- **Icons:** Lucide React
