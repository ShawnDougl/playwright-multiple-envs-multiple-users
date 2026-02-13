# Login Page Test Plan

## Application Overview

This test plan covers the login functionality of the Practice Test Automation login page. It includes positive, negative, edge case, and validation scenarios for comprehensive coverage.

## Test Scenarios

### 1. Login Functionality

**Seed:** `tests/seed.spec.ts`

#### 1.1. Successful Login (Happy Path)

**File:** `tests/login-success.spec.ts`

**Steps:**
  1. Navigate to the login page.
    - expect: Login page is displayed.
  2. Enter username: student.
    - expect: Username field contains 'student'.
  3. Enter password: Password123.
    - expect: Password field contains 'Password123'.
  4. Click the 'Submit' button.
    - expect: Redirected to URL containing '/logged-in-successfully/'.
    - expect: Page displays success message.
    - expect: 'Log out' button is visible.

#### 1.2. Invalid Username (Negative Test)

**File:** `tests/login-invalid-username.spec.ts`

**Steps:**
  1. Navigate to the login page.
    - expect: Login page is displayed.
  2. Enter username: incorrectUser.
    - expect: Username field contains 'incorrectUser'.
  3. Enter password: Password123.
    - expect: Password field contains 'Password123'.
  4. Click the 'Submit' button.
    - expect: Error message is displayed.
    - expect: Error message text: 'Your username is invalid!'

#### 1.3. Invalid Password (Negative Test)

**File:** `tests/login-invalid-password.spec.ts`

**Steps:**
  1. Navigate to the login page.
    - expect: Login page is displayed.
  2. Enter username: student.
    - expect: Username field contains 'student'.
  3. Enter password: incorrectPassword.
    - expect: Password field contains 'incorrectPassword'.
  4. Click the 'Submit' button.
    - expect: Error message is displayed.
    - expect: Error message text: 'Your password is invalid!'

#### 1.4. Empty Username and Password (Validation)

**File:** `tests/login-empty-fields.spec.ts`

**Steps:**
  1. Navigate to the login page.
    - expect: Login page is displayed.
  2. Leave both username and password fields empty.
    - expect: Fields are empty.
  3. Click the 'Submit' button.
    - expect: Error message is displayed.
    - expect: Error message text indicates missing credentials.

#### 1.5. Empty Username (Validation)

**File:** `tests/login-empty-username.spec.ts`

**Steps:**
  1. Navigate to the login page.
    - expect: Login page is displayed.
  2. Leave username field empty.
    - expect: Username field is empty.
  3. Enter password: Password123.
    - expect: Password field contains 'Password123'.
  4. Click the 'Submit' button.
    - expect: Error message is displayed.
    - expect: Error message text indicates missing username.

#### 1.6. Empty Password (Validation)

**File:** `tests/login-empty-password.spec.ts`

**Steps:**
  1. Navigate to the login page.
    - expect: Login page is displayed.
  2. Enter username: student.
    - expect: Username field contains 'student'.
  3. Leave password field empty.
    - expect: Password field is empty.
  4. Click the 'Submit' button.
    - expect: Error message is displayed.
    - expect: Error message text indicates missing password.

#### 1.7. SQL Injection Attempt (Security Edge Case)

**File:** `tests/login-sql-injection.spec.ts`

**Steps:**
  1. Navigate to the login page.
    - expect: Login page is displayed.
  2. Enter username: student' OR '1'='1.
    - expect: Username field contains SQL injection string.
  3. Enter password: Password123.
    - expect: Password field contains 'Password123'.
  4. Click the 'Submit' button.
    - expect: Login fails.
    - expect: Error message is displayed.
    - expect: No sensitive information is exposed.

#### 1.8. XSS Attempt (Security Edge Case)

**File:** `tests/login-xss-attempt.spec.ts`

**Steps:**
  1. Navigate to the login page.
    - expect: Login page is displayed.
  2. Enter username: <script>alert('XSS')</script>.
    - expect: Username field contains XSS string.
  3. Enter password: Password123.
    - expect: Password field contains 'Password123'.
  4. Click the 'Submit' button.
    - expect: Login fails.
    - expect: Error message is displayed.
    - expect: No script is executed.

#### 1.9. Password Case Sensitivity

**File:** `tests/login-password-case.spec.ts`

**Steps:**
  1. Navigate to the login page.
    - expect: Login page is displayed.
  2. Enter username: student.
    - expect: Username field contains 'student'.
  3. Enter password: password123 (lowercase).
    - expect: Password field contains 'password123'.
  4. Click the 'Submit' button.
    - expect: Login fails.
    - expect: Error message is displayed.

#### 1.10. Username Case Sensitivity

**File:** `tests/login-username-case.spec.ts`

**Steps:**
  1. Navigate to the login page.
    - expect: Login page is displayed.
  2. Enter username: Student (capital S).
    - expect: Username field contains 'Student'.
  3. Enter password: Password123.
    - expect: Password field contains 'Password123'.
  4. Click the 'Submit' button.
    - expect: Login fails.
    - expect: Error message is displayed.
