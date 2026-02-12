# Frontend-Backend Integration Documentation

## Overview
This document describes the integration between the Next.js frontend and Express.js backend using Axios for API communication.

## Architecture

### Backend API Endpoints
The backend runs on `http://localhost:5000` with the following endpoints:

#### Contact Endpoints
- `GET /contacts` - Get all contacts
- `GET /contacts/:id` - Get contact by ID
- `POST /contacts` - Create new contact
- `PUT /contacts/:id` - Update contact
- `DELETE /contacts/:id` - Delete contact

#### User Endpoints
- `GET /users` - Get all users
- `GET /users/:id` - Get user by ID
- `POST /addUser` - Create new user
- `PUT /users/:id` - Update user
- `DELETE /users/:id` - Delete user

### Frontend Structure

#### API Service Layer (`src/services/`)
- **api.js** - Axios instance with interceptors for request/response handling
- **contactService.js** - Contact API methods
- **userService.js** - User API methods

#### State Management
- **ContactContext.jsx** - React Context for managing contact state
  - Fetches contacts on mount
  - Provides methods for CRUD operations
  - Handles loading and error states

#### Pages
- **Dashboard** - Lists all contacts with edit/delete actions
- **Add Contact** - Form to create new contacts
- **Add User** - Form to create new users
- **Edit Contact** - Form to update existing contacts

## Setup Instructions

### Backend Setup
1. Navigate to backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies (if not already installed):
   ```bash
   npm install
   ```

3. Ensure MongoDB is running locally on port 27017

4. Start the backend server:
   ```bash
   npm run dev
   ```
   The server will run on http://localhost:5000

### Frontend Setup
1. Navigate to frontend directory:
   ```bash
   cd frontend/my-app
   ```

2. Install dependencies (if not already installed):
   ```bash
   npm install
   ```

3. Environment configuration:
   - The `.env.local` file is already configured with:
     ```
     NEXT_PUBLIC_API_URL=http://localhost:5000
     ```

4. Start the frontend development server:
   ```bash
   npm run dev
   ```
   The app will run on http://localhost:3000

## Key Features Implemented

### 1. Axios Configuration
- Base URL configuration via environment variables
- Request/response interceptors for error handling
- Centralized API instance

### 2. Error Handling
- Try-catch blocks in all API calls
- User-friendly error messages displayed in UI
- Console logging for debugging

### 3. Loading States
- Loading indicators during API calls
- Disabled buttons during form submissions
- Loading states for data fetching

### 4. CORS Configuration
- Backend configured to accept requests from http://localhost:3000
- Credentials support enabled

## Data Flow

### Fetching Contacts
```
Component Mount → ContactContext useEffect → contactService.getAllContacts() 
→ Axios GET request → Backend API → MongoDB → Response → Update State → Render
```

### Creating Contact
```
Form Submit → addContact() → contactService.createContact() 
→ Axios POST request → Backend API → MongoDB → Response → Update State → Navigate
```

### Updating Contact
```
Edit Page Load → getContactById() → Populate Form 
→ Form Submit → updateContact() → Axios PUT request 
→ Backend API → MongoDB → Response → Update State → Navigate
```

### Deleting Contact
```
Delete Button Click → Show Modal → Confirm → deleteContact() 
→ Axios DELETE request → Backend API → MongoDB → Response → Update State
```

## Important Notes

### MongoDB ID Field
- Backend uses `_id` (MongoDB default)
- Frontend updated to use `_id` instead of `id`
- All references updated in Dashboard and Edit pages

### Async Operations
- All CRUD operations are now asynchronous
- Proper error handling with try-catch
- Loading states prevent duplicate submissions

### Environment Variables
- Frontend: `NEXT_PUBLIC_API_URL` in `.env.local`
- Backend: `PORT` and `DATABASE_URL` in `.env`

## Testing the Integration

1. **Start both servers** (backend on :5000, frontend on :3000)

2. **Test Contact CRUD:**
   - Navigate to http://localhost:3000
   - Click "View Dashboard"
   - Create a new contact using "New Contact" button
   - Edit an existing contact
   - Delete a contact

3. **Test User Creation:**
   - Click "New User" on dashboard
   - Fill in user details
   - Submit form

4. **Check Console/Network Tab:**
   - Open browser DevTools
   - Monitor Network tab for API calls
   - Check Console for any errors

## Troubleshooting

### CORS Errors
- Ensure backend CORS is configured for `http://localhost:3000`
- Check that both servers are running

### Connection Refused
- Verify backend is running on port 5000
- Check MongoDB is running

### 404 Not Found
- Verify API endpoint URLs match between frontend and backend
- Check backend routes in main.js

### Data Not Loading
- Check browser console for errors
- Verify MongoDB has data
- Check network tab for failed requests

## Future Improvements

1. **Authentication:**
   - Add JWT token management in axios interceptors
   - Implement login/logout functionality

2. **Pagination:**
   - Add pagination for contact list
   - Implement infinite scroll

3. **Search & Filter:**
   - Add search functionality
   - Filter contacts by user

4. **Validation:**
   - Add client-side form validation
   - Display validation errors from backend

5. **Optimistic Updates:**
   - Update UI before API response
   - Rollback on error
