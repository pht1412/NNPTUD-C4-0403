# API CRUD Operations - NNPTUD-C4

## Tổng Quan
Đã tạo các API CRUD hoàn chỉnh cho 2 object: **Roles** (Vai trò) và **Users** (Người dùng).

---

## 1. ROLES API - CRUD Operations

### GET /api/v1/roles
**Mô tả:** Lấy danh sách tất cả roles (không bao gồm những roles đã xóa)
- **Method:** GET
- **URL:** http://localhost:3000/api/v1/roles
- **Response:** Mảng danh sách roles

### GET /api/v1/roles/:id
**Mô tả:** Lấy thông tin chi tiết một role theo ID
- **Method:** GET
- **URL:** http://localhost:3000/api/v1/roles/r1
- **Response:** Chi tiết role hoặc lỗi 404

### GET /api/v1/roles/:id/users ⭐
**Mô tả:** Lấy tất cả users trong một role
- **Method:** GET
- **URL:** http://localhost:3000/api/v1/roles/r1/users
- **Response:** Mảng tất cả users có role ID là r1
- **Ví dụ:**
  - r1 (Admin): 2 users (nguyenvana, ngocanh)
  - r2 (Editor): 3 users (tranthib, dangminh, doquang)
  - r3 (User): 5 users (levanc, phamthid, hoanganh, phamkhoa, truonglinh)

### POST /api/v1/roles
**Mô tả:** Tạo role mới
- **Method:** POST
- **URL:** http://localhost:3000/api/v1/roles
- **Body:**
```json
{
  "name": "Người kiểm duyệt",
  "description": "Quản lý và kiểm duyệt nội dung"
}
```
- **Response:** Role vừa tạo (ID auto-generated)

### PUT /api/v1/roles/:id
**Mô tả:** Cập nhật thông tin role
- **Method:** PUT
- **URL:** http://localhost:3000/api/v1/roles/r1
- **Body:**
```json
{
  "name": "Quản trị viên hệ thống",
  "description": "Toàn quyền quản lý hệ thống"
}
```
- **Response:** Role sau khi cập nhật

### DELETE /api/v1/roles/:id
**Mô tả:** Xóa role (soft delete - đánh dấu isDeleted = true)
- **Method:** DELETE
- **URL:** http://localhost:3000/api/v1/roles/r1
- **Response:** Role sau khi xóa (isDeleted: true)

---

## 2. USERS API - CRUD Operations

### GET /api/v1/users
**Mô tả:** Lấy danh sách tất cả users (không bao gồm những users đã xóa)
- **Method:** GET
- **URL:** http://localhost:3000/api/v1/users
- **Response:** Mảng danh sách users

### GET /api/v1/users/:username
**Mô tả:** Lấy thông tin chi tiết một user theo username
- **Method:** GET
- **URL:** http://localhost:3000/api/v1/users/nguyenvana
- **Response:** Chi tiết user hoặc lỗi 404

### POST /api/v1/users
**Mô tả:** Tạo user mới
- **Method:** POST
- **URL:** http://localhost:3000/api/v1/users
- **Body:**
```json
{
  "username": "newuser",
  "password": "password123",
  "email": "newuser@gmail.com",
  "fullName": "Người Dùng Mới",
  "avatarUrl": "https://i.sstatic.net/l60Hf.png",
  "status": true,
  "role": "r3"
}
```
- **Response:** User vừa tạo
- **Validations:**
  - username: bắt buộc (không được trùng lặp)
  - role: bắt buộc (phải tồn tại trong dataRole)

### PUT /api/v1/users/:username
**Mô tả:** Cập nhật thông tin user
- **Method:** PUT
- **URL:** http://localhost:3000/api/v1/users/nguyenvana
- **Body:**
```json
{
  "fullName": "Nguyễn Văn A - Updated",
  "email": "vana.updated@gmail.com",
  "status": true,
  "role": "r2"
}
```
- **Response:** User sau khi cập nhật
- **Features:**
  - Có thể cập nhật role (phải validate role ID)
  - Tự động cập nhật timestamp updatedAt

### DELETE /api/v1/users/:username
**Mô tả:** Xóa user (soft delete - đánh dấu isDeleted = true)
- **Method:** DELETE
- **URL:** http://localhost:3000/api/v1/users/nguyenvana
- **Response:** User sau khi xóa (isDeleted: true)

---

## 3. Cách Import vào Postman

1. **Mở Postman**
2. **Click:** Collections → Import
3. **Chọn file:** `NNPTUD-C4.postman_collection.json`
4. **Click:** Import

Hoặc kéo-thả file vào Postman window

---

## 4. Có sẵn Requests

### Roles Collection (6 requests):
- ✅ Get All Roles
- ✅ Get Role By ID (r1)
- ✅ Get All Users in Role (r1/users) ⭐
- ✅ Create New Role
- ✅ Update Role
- ✅ Delete Role

### Users Collection (5 requests):
- ✅ Get All Users
- ✅ Get User By Username
- ✅ Create New User
- ✅ Update User
- ✅ Delete User

### Test Scenarios (3 requests):
- ✅ Get Users in Admin Role (r1)
- ✅ Get Users in Editor Role (r2)
- ✅ Get Users in User Role (r3)

---

## 5. Server Status
- **Status:** ✅ Running
- **Base URL:** http://localhost:3000
- **API Prefix:** /api/v1

---

## 6. Data Structure

### Role Object
```json
{
  "id": "r1",
  "name": "Quản trị viên",
  "description": "Toàn quyền quản lý hệ thống",
  "creationAt": "2026-03-04T08:00:00.000Z",
  "updatedAt": "2026-03-04T08:00:00.000Z",
  "isDeleted": false
}
```

### User Object
```json
{
  "username": "nguyenvana",
  "password": "123456",
  "email": "vana@gmail.com",
  "fullName": "Nguyễn Văn A",
  "avatarUrl": "https://i.sstatic.net/l60Hf.png",
  "status": true,
  "loginCount": 15,
  "role": {
    "id": "r1",
    "name": "Quản trị viên",
    "description": "Toàn quyền quản lý hệ thống"
  },
  "creationAt": "2026-03-04T08:10:00.000Z",
  "updatedAt": "2026-03-04T08:10:00.000Z",
  "isDeleted": false
}
```

---

## 7. Tính năng chính

✅ **Soft Delete:** Users và Roles được đánh dấu `isDeleted: true` thay vì xóa vĩnh viễn
✅ **Auto Timestamps:** CreationAt và UpdatedAt tự động cập nhật
✅ **Validation:** 
  - Username không trùng lặp
  - Role phải tồn tại
✅ **Nested Query:** GET `/api/v1/roles/:id/users` - lấy tất cả users trong role
✅ **Error Handling:** Trả về lỗi 404, 400, 409 với thông báo chi tiết
