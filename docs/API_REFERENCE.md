# API Endpoints Reference

## Base URL
```
http://localhost:5000
```

## Contact Endpoints

### Get All Contacts
```http
GET /contacts
```
**Frontend Usage:**
```javascript
contactService.getAllContacts()
```
**Response:**
```json
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "fullName": "John Doe",
    "phone": "670000000",
    "email": "contact@gmail.co",
    "addedBy": "Eric"
  }
]
```

---

### Get Contact By ID
```http
GET /contacts/:id
```
**Frontend Usage:**
```javascript
contactService.getContactById(id)
```
**Response:**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "fullName": "John Doe",
  "phone": "670000000",
  "email": "contact@gmail.co",
  "addedBy": "Eric"
}
```

---

### Create Contact
```http
POST /contacts
Content-Type: application/json
```
**Frontend Usage:**
```javascript
contactService.createContact({
  fullName: "John Doe",
  phone: "670000000",
  email: "contact@gmail.co",
  addedBy: "Eric"
})
```
**Request Body:**
```json
{
  "fullName": "John Doe",
  "phone": "670000000",
  "email": "contact@gmail.co",
  "addedBy": "Eric"
}
```
**Response:**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "fullName": "John Doe",
  "phone": "670000000",
  "email": "contact@gmail.co",
  "addedBy": "Eric"
}
```

---

### Update Contact
```http
PUT /contacts/:id
Content-Type: application/json
```
**Frontend Usage:**
```javascript
contactService.updateContact(id, {
  fullName: "John Updated",
  phone: "670000001",
  email: "updated@gmail.co",
  addedBy: "Eric"
})
```
**Request Body:**
```json
{
  "fullName": "John Updated",
  "phone": "670000001",
  "email": "updated@gmail.co",
  "addedBy": "Eric"
}
```

---

### Delete Contact
```http
DELETE /contacts/:id
```
**Frontend Usage:**
```javascript
contactService.deleteContact(id)
```
**Response:**
```json
{
  "message": "Contact deleted successfully"
}
```

---

## User Endpoints

### Get All Users
```http
GET /users
```
**Frontend Usage:**
```javascript
userService.getAllUsers()
```

---

### Get User By ID
```http
GET /users/:id
```
**Frontend Usage:**
```javascript
userService.getUserById(id)
```

---

### Create User
```http
POST /addUser
Content-Type: application/json
```
**Frontend Usage:**
```javascript
userService.createUser({
  firstName: "John",
  lastName: "Doe",
  category: "Admin"
})
```
**Request Body:**
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "category": "Admin"
}
```

---

### Update User
```http
PUT /users/:id
Content-Type: application/json
```
**Frontend Usage:**
```javascript
userService.updateUser(id, {
  firstName: "John",
  lastName: "Doe",
  category: "Manager"
})
```

---

### Delete User
```http
DELETE /users/:id
```
**Frontend Usage:**
```javascript
userService.deleteUser(id)
```

---

## Error Responses

### Validation Error (400)
```json
{
  "message": "Validation error",
  "errors": [
    {
      "field": "email",
      "message": "Invalid email format"
    }
  ]
}
```

### Not Found (404)
```json
{
  "message": "Contact not found"
}
```

### Server Error (500)
```json
{
  "message": "Internal server error"
}
```

---

## Frontend Service Methods

### Contact Service
```javascript
import { contactService } from '@/services/contactService';

// All methods return promises
await contactService.getAllContacts();
await contactService.getContactById(id);
await contactService.createContact(data);
await contactService.updateContact(id, data);
await contactService.deleteContact(id);
```

### User Service
```javascript
import { userService } from '@/services/userService';

// All methods return promises
await userService.getAllUsers();
await userService.getUserById(id);
await userService.createUser(data);
await userService.updateUser(id, data);
await userService.deleteUser(id);
```

---

## Axios Configuration

### Base Configuration (api.js)
```javascript
const api = axios.create({
  baseURL: 'http://localhost:5000',
  headers: {
    'Content-Type': 'application/json',
  },
});
```

### Request Interceptor
- Automatically adds authorization headers (if configured)
- Logs requests in development

### Response Interceptor
- Handles errors globally
- Provides consistent error format
- Logs errors to console

---

## Testing with cURL

### Create Contact
```bash
curl -X POST http://localhost:5000/contacts \
  -H "Content-Type: application/json" \
  -d '{
    "fullName": "Test User",
    "phone": "1234567890",
    "email": "test@example.com",
    "addedBy": "Admin"
  }'
```

### Get All Contacts
```bash
curl http://localhost:5000/contacts
```

### Update Contact
```bash
curl -X PUT http://localhost:5000/contacts/CONTACT_ID \
  -H "Content-Type: application/json" \
  -d '{
    "fullName": "Updated Name",
    "phone": "9876543210",
    "email": "updated@example.com",
    "addedBy": "Admin"
  }'
```

### Delete Contact
```bash
curl -X DELETE http://localhost:5000/contacts/CONTACT_ID
```
