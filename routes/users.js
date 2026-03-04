var express = require('express');
var router = express.Router();
let { dataUser, dataRole } = require('../utils/data');
let { genID } = require('../utils/idHandler');

// list all users (not deleted)
router.get('/', function (req, res, next) {
  let result = dataUser.filter(e => !e.isDeleted);
  res.send(result);
});

// get one user by username
router.get('/:username', function (req, res, next) {
  let username = req.params.username;
  let result = dataUser.filter(e => e.username === username && !e.isDeleted);
  if (result.length) {
    res.send(result[0]);
  } else {
    res.status(404).send({ message: 'USERNAME NOT FOUND' });
  }
});

// create a new user
router.post('/', function (req, res, next) {
  // require username and role
  const { username, role } = req.body;
  if (!username || !role) {
    res.status(400).send({ message: 'username and role are required' });
    return;
  }
  // check existing username
  if (dataUser.find(u => u.username === username)) {
    res.status(409).send({ message: 'USERNAME ALREADY EXISTS' });
    return;
  }
  // validate role id
  let foundRole = dataRole.find(r => r.id === role);
  if (!foundRole || foundRole.isDeleted) {
    res.status(400).send({ message: 'ROLE NOT FOUND' });
    return;
  }
  let newUser = {
    username,
    password: req.body.password || '',
    email: req.body.email || '',
    fullName: req.body.fullName || '',
    avatarUrl: req.body.avatarUrl || '',
    status: req.body.status !== undefined ? req.body.status : true,
    loginCount: req.body.loginCount || 0,
    role: foundRole,
    creationAt: new Date(),
    updatedAt: new Date(),
    isDeleted: false
  };
  dataUser.push(newUser);
  res.send(newUser);
});

// update a user by username
router.put('/:username', function (req, res, next) {
  let username = req.params.username;
  let result = dataUser.filter(e => e.username === username && !e.isDeleted);
  if (result.length) {
    let user = result[0];
    let keys = Object.keys(req.body);
    for (const key of keys) {
      if (key === 'role') {
        let foundRole = dataRole.find(r => r.id === req.body.role);
        if (!foundRole || foundRole.isDeleted) {
          res.status(400).send({ message: 'ROLE NOT FOUND' });
          return;
        }
        user.role = foundRole;
        continue;
      }
      if (user.hasOwnProperty(key)) {
        user[key] = req.body[key];
      }
    }
    user.updatedAt = new Date();
    res.send(user);
  } else {
    res.status(404).send({ message: 'USERNAME NOT FOUND' });
  }
});

// delete a user (soft delete)
router.delete('/:username', function (req, res, next) {
  let username = req.params.username;
  let result = dataUser.filter(e => e.username === username && !e.isDeleted);
  if (result.length) {
    let user = result[0];
    user.isDeleted = true;
    user.updatedAt = new Date();
    res.send(user);
  } else {
    res.status(404).send({ message: 'USERNAME NOT FOUND' });
  }
});

module.exports = router;
