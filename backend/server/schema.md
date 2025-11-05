# Database Schema

This document outlines the database schema for the complaint management system.

## Tables

### `users`

Stores information about all users in the system.

| Column | Type | Description |
| --- | --- | --- |
| `id` | `uuid` | Primary Key |
| `email` | `varchar(255)` | User's email address (unique) |
| `password` | `varchar(255)` | Hashed password |
| `role` | `enum` | User's role (`USER`, `SURVEYOR`, `ADMIN`, `WORKER`) |
| `created_at` | `timestamp` | Timestamp of creation |
| `updated_at` | `timestamp` | Timestamp of last update |

### `complaints`

Stores the details of each complaint.

| Column | Type | Description |
| --- | --- | --- |
| `id` | `uuid` | Primary Key |
| `title` | `varchar(255)` | Title of the complaint |
| `description` | `text` | Detailed description of the complaint |
| `latitude` | `decimal` | Latitude of the complaint location |
| `longitude` | `decimal` | Longitude of the complaint location |
| `status` | `enum` | Current status (`PENDING`, `ASSIGNED`, `IN_PROGRESS`, `RESOLVED`) |
| `user_id` | `uuid` | Foreign key to `users` table (the user who created it) |
| `created_at` | `timestamp` | Timestamp of creation |
| `updated_at` | `timestamp` | Timestamp of last update |

### `complaint_assignments`

Links complaints to the workers assigned to resolve them.

| Column | Type | Description |
| --- | --- | --- |
| `id` | `uuid` | Primary Key |
| `complaint_id` | `uuid` | Foreign key to `complaints` table |
| `worker_id` | `uuid` | Foreign key to `users` table (the assigned worker) |
| `assigned_by` | `uuid` | Foreign key to `users` table (the admin who assigned it) |
| `created_at` | `timestamp` | Timestamp of assignment |

### `complaint_media`

Stores media files (images, videos) associated with a complaint.

| Column | Type | Description |
| --- | --- | --- |
| `id` | `uuid` | Primary Key |
| `complaint_id` | `uuid` | Foreign key to `complaints` table |
| `url` | `varchar(255)` | URL of the media file in S3 |
| `media_type` | `varchar(50)` | Type of media (e.g., 'image/jpeg') |
| `uploaded_by` | `uuid` | Foreign key to `users` table |
| `created_at` | `timestamp` | Timestamp of upload |
