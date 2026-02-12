# Quick Start Guide - Frontend-Backend Integration

## Start the Application

### Terminal 1 - Backend
```bash
cd backend
npm run dev
```
✓ Backend running on http://localhost:5000

### Terminal 2 - Frontend
```bash
cd frontend/my-app
npm run dev
```
✓ Frontend running on http://localhost:3000

### Terminal 3 - MongoDB (if not running as service)
```bash
mongod
```
✓ MongoDB running on port 27017

## API Integration Summary

### Files Created
```
frontend/my-app/src/
├── services/
│   ├── api.js              # Axios instance & interceptors
│   ├── contactService.js   # Contact API methods
│   └── userService.js      # User API methods
└── .env.local              # Environment variables
```

### Files Modified
```
frontend/my-app/src/
├── context/ContactContext.jsx           # Added API integration
├── app/dashboard/page.jsx               # Updated to use _id, loading states
├── app/dashboard/add-contact/page.jsx   # Added async API calls
├── app/dashboard/add-user/page.jsx      # Added async API calls
└── app/dashboard/edit-contact/[id]/page.jsx  # Added async API calls

backend/
└── main.js                              # Added CORS support
```

## Key Changes

### 1. Axios Services
All API calls now go through dedicated service files:
```javascript
import { contactService } from '@/services/contactService';

// Get all contacts
const contacts = await contactService.getAllContacts();

// Create contact
await contactService.createContact(formData);

// Update contact
await contactService.updateContact(id, formData);

// Delete contact
await contactService.deleteContact(id);
```

### 2. ContactContext
Now fetches real data from backend:
```javascript
- Mock data removed
- useEffect fetches contacts on mount
- All methods now async
- Loading and error states added
```

### 3. MongoDB ID Field
Changed from `id` to `_id` to match MongoDB:
```javascript
// Before
contact.id

// After
contact._id
```

### 4. CORS Enabled
Backend now accepts requests from frontend:
```javascript
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));
```

## Testing Checklist

- [ ] Backend starts without errors
- [ ] Frontend starts without errors
- [ ] Dashboard loads contacts from database
- [ ] Can create new contact
- [ ] Can edit existing contact
- [ ] Can delete contact
- [ ] Error messages display properly
- [ ] Loading states work correctly
- [ ] Can create new user

## Environment Variables

### Frontend (.env.local)
```
NEXT_PUBLIC_API_URL=http://localhost:5000
```

### Backend (.env)
```
DATABASE_URL=mongodb://127.0.0.1:27017/contactsdb
PORT=5000
```

## Common Issues

**Issue:** CORS error
**Solution:** Ensure both servers are running and backend has CORS configured

**Issue:** Cannot connect to backend
**Solution:** Verify backend is running on port 5000

**Issue:** No contacts showing
**Solution:** Check MongoDB has data, check browser console for errors

**Issue:** 404 errors
**Solution:** Verify API endpoints match in backend and frontend services
