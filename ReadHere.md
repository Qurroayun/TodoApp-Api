Todo API App

Aplikasi Todo berbasis ReactJS yang menggunakan REST API dari DummyJSON.  
Project ini dibuat sebagai technical test dengan fokus pada clean architecture, API integration, React Query, dan modular service pattern.

#Cara Install & Menjalankan Project

1. Clone Repository https://github.com/Qurroayun/TodoApp-Api.git
2. cd todo-app-api
3. npm install
4. npm run dev -: Aplikasi akan berjalan pada local development server

#Features

- Fetch Todo dari API
- Add Todo
- Toggle Todo Status (Completed / Pending)
- Delete Todo
- Search Todo
- Filter Todo
  - All
  - Completed
  - Pending
- Pagination
- Loading State
- Error Handling

#Teknologi Yang Digunakan

- React JS
- TypeScript
- Vite
- Tailwind CSS
- Shadcn UI
- Axios
- Axios Interceptor
- React Query (@tanstack/react-query)
- DummyJSON API

#Architecture

Project menggunakan pendekatan modular architecture:

```
src/

components/
ui/
TodoForm.tsx
TodoTable.tsx
SearchBar.tsx

hooks/
useTodos.ts
useTodoMutations.ts

services/
api.ts
todoService.ts

pages/
HomePage.tsx

types/
Todo.ts

App.tsx
main.tsx
```
