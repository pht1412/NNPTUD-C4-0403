var express = require('express');
var router = express.Router();
let { dataRole, dataUser } = require('../utils/data');
let { genID } = require('../utils/idHandler');

// list all roles (not deleted)
router.get('/', function (req, res, next) {
  let result = dataRole.filter(e => !e.isDeleted);
  res.send(result);
});

// get one role by id
router.get('/:id', function (req, res, next) {
  let id = req.params.id;
  let result = dataRole.filter(e => e.id === id && !e.isDeleted);
  if (result.length) {
    res.send(result[0]);
  } else {
    res.status(404).send({ message: 'ROLE ID NOT FOUND' });
  }
});

// get all users in a role
router.get('/:id/users', function (req, res, next) {
  let id = req.params.id;
  let result = dataRole.filter(e => e.id === id && !e.isDeleted);
  if (result.length) {
    result = dataUser.filter(e => e.role.id === id && !e.isDeleted);
    res.send(result);
  } else {
    res.status(404).send({ message: 'ROLE ID NOT FOUND' });
  }
});

// create a new role
router.post('/', function (req, res, next) {
  const { name, description } = req.body;
  if (!name) {
    res.status(400).send({ message: 'Role name is required' });
    return;
  }
  let newRole = {
    id: genID(dataRole),
    name,
    description: description || '',
    creationAt: new Date(),
    updatedAt: new Date(),
    isDeleted: false
  };
  dataRole.push(newRole);
  res.send(newRole);
});

// update a role by id
router.put('/:id', function (req, res, next) {
  let id = req.params.id;
  let result = dataRole.filter(e => e.id === id && !e.isDeleted);
  if (result.length) {
    let role = result[0];
    let keys = Object.keys(req.body);
    for (const key of keys) {
      if (role.hasOwnProperty(key)) {
        role[key] = req.body[key];
      }
    }
    role.updatedAt = new Date();
    res.send(role);
  } else {
    res.status(404).send({ message: 'ROLE ID NOT FOUND' });
  }
});

// delete a role (soft delete)
router.delete('/:id', function (req, res, next) {
  let id = req.params.id;
  let result = dataRole.filter(e => e.id === id && !e.isDeleted);
  if (result.length) {
    let role = result[0];
    role.isDeleted = true;
    role.updatedAt = new Date();
    res.send(role);
  } else {
    res.status(404).send({ message: 'ROLE ID NOT FOUND' });
  }
});

module.exports = router;
