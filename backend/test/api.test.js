const request = require('supertest');
require('dotenv').config();
const path = require('path');

const BASE_URL = `http://localhost:${process.env.PORT || 3000}`;

describe('open API Tests', () => {
  it('should create a new user without an image', async () => {
    const uniqueUsername = `testuser_noimage_${Date.now()}`;
    const uniqueEmail = `noimage_${Date.now()}@example.com`;

    const res = await request(BASE_URL)
      .post('/api/pract/createUsers')
      .field('userName', uniqueUsername)
      .field('email', uniqueEmail)
      .field('password', 'securepassword123');

    console.log(res.body)
    expect(res.body.success).toBe(true);
    expect(res.body.message).toEqual('user created !!');
    expect(res.body.newuser).toHaveProperty('id');
    expect(res.body.newuser.username).toEqual(uniqueUsername);
    expect(res.body.newuser.email).toEqual(uniqueEmail);
    expect(res.body.newuser.image).toBeNull();
  });

  // You should also add the test for successful user creation *with* an image:
  it('should create a new user with an image', async () => {
    const uniqueUsername = `testuser_image_${Date.now()}`;
    const uniqueEmail = `image_${Date.now()}@example.com`;

    const dummyImagePath = path.resolve(__dirname, '..', 'test/picture.png');

    const res = await request(BASE_URL)
      .post('/api/pract/createUsers')
      .field('userName', uniqueUsername)
      .field('email', uniqueEmail)
      .field('password', 'securepassword123')
      .attach('image', dummyImagePath); // Attach the dummy image

    expect(res.statusCode).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.message).toEqual('user created !!');
    expect(res.body.newuser).toHaveProperty('id');
    expect(res.body.newuser.username).toEqual(uniqueUsername);
    expect(res.body.newuser.email).toEqual(uniqueEmail);
    expect(res.body.newuser.image).not.toBeNull();
    expect(res.body.newuser.image).toContain('uploads');
  });

  it('should return 200 with success: false for missing fields', async () => {
    const res = await request(BASE_URL)
      .post('/api/pract/createUsers')
      .field('userName', 'test_incomplete')
      .field('email', 'incomplete@example.com');

    expect(res.body.success).toBe(false);
    expect(res.body.message).toEqual('please enter al fields!!');
  });

  it('should return 201 with success: false if username already exists', async () => {
    const existingUsername = `existing_user_${Date.now()}`;
    const emailForExisting = `existing_${Date.now()}@example.com`;

    // Create a user first
    await request(BASE_URL)
      .post('/api/pract/createUsers')
      .field('userName', existingUsername)
      .field('email', emailForExisting)
      .field('password', 'password123');

    // Try to create another user with the same username
    const res = await request(BASE_URL)
      .post('/api/pract/createUsers')
      .field('userName', existingUsername) // Duplicate username
      .field('email', `new_email_${Date.now()}@example.com`)
      .field('password', 'newpassword');

    expect(res.body.success).toBe(false);
    expect(res.body.message).toEqual('user already exist use different username ');
  });

  it('should return 200 with success: false if email already exists', async () => {
    const existingEmail = `existing_email_${Date.now()}@example.com`;
    const usernameForExisting = `user_for_existing_email_${Date.now()}`;

    // Create a user first
    await request(BASE_URL)
      .post('/api/pract/createUsers')
      .field('userName', usernameForExisting)
      .field('email', existingEmail)
      .field('password', 'password123');

    // Try to create another user with the same email
    const res = await request(BASE_URL)
      .post('/api/pract/createUsers')
      .field('userName', `new_user_${Date.now()}`)
      .field('email', existingEmail)
      .field('password', 'newpassword');

    expect(res.body.success).toBe(false);
    expect(res.body.message).toEqual('user already exist use different email ');
  });

  // login
  it('should login a  user', async () => {
    const userData = {
      email: "noimage_1753157344088@example.com",
      password: 'securepassword123'
    };

    const res = await request(BASE_URL)
      .post('/api/pract/login')
      .send(userData);

    console.log(res.body)
    expect(res.body.success).toBe(true);
    expect(res.body.message).toEqual('Login successful');
    expect(res.body.user).toHaveProperty('id');
    expect(res.body.user.email).toEqual("noimage_1753157344088@example.com");
  });


  // 
});


describe('test for authorization needed', () => {
  let authToken = '';
  const userCredentials = {
    email: "noimage_1753157344088@example.com",
    password: "securepassword123"
  };

  beforeAll(async () => {
    const loginRes = await request(BASE_URL)
      .post('/api/pract/login')
      .send({
        email: userCredentials.email,
        password: userCredentials.password
      });

    authToken = loginRes.body.token;
  });

  it('should get a list of all users when authenticated', async () => {
    const res = await request(BASE_URL)
      .get('/api/pract/getallusers')
      .set('Authorization', `Bearer ${authToken}`);

    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.users)).toBe(true);
    expect(res.body.users.length).toBeGreaterThan(0);
    expect(res.body.users[0]).toHaveProperty('id');
    expect(res.body.users[0]).toHaveProperty('username');
    expect(res.body.users[0]).toHaveProperty('email');
    expect(res.body.users[0]).not.toHaveProperty('password');
  });


  it('should return 401 Unauthorized if no token is provided', async () => {
    const res = await request(BASE_URL)
      .get('/api/pract/getallusers');

    expect(res.statusCode).toBe(401);
    expect(res.body.success).toBe(false);
    expect(res.body.message).toEqual('Authorization token missing');
  });

  it('should return 401 Unauthorized if the token is invalid', async () => {
    const res = await request(BASE_URL)
      .get('/api/pract/getallusers')
      .set('Authorization', 'Bearer an-invalid-token-string');

    expect(res.statusCode).toBe(401);
    expect(res.body.success).toBe(false);
  });


  // get user by id 
  it('should return the user by id', async () => {
    const res = await request(BASE_URL)
      .get('/api/pract/getusersbyid/1')
      .set('Authorization', `Bearer ${authToken}`);
      console.log(res.body)

    expect(res.body.success).toBe(true);
  });
});