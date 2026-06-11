const express = require('express');
const router = express.Router();

const {
  getSystems,
  getSubsystems,

  getPiusBySystem,
  getPiusBySubsystem,

  getUnitsCards,
  getComponents,
  getParameters,

  addSystem,
  addSubsystem,
  addPiu,
  addUnitCard,
  addComponent

} = require('../controllers/hierarchy.controller');


// ================= GET ROUTES =================

router.get('/systems', getSystems);

router.get(
  '/subsystems/:systemId',
  getSubsystems
);


// PIUs directly under system

router.get(
  '/pius/system/:systemId',
  getPiusBySystem
);


// PIUs under subsystem

router.get(
  '/pius/subsystem/:subsystemId',
  getPiusBySubsystem
);


router.get(
  '/units-cards/:piuId',
  getUnitsCards
);

router.get(
  '/components/:unitCardId',
  getComponents
);

router.get(
  '/parameters/:componentId',
  getParameters
);


// ================= POST ROUTES =================

router.post('/systems', addSystem);

router.post('/subsystems', addSubsystem);

router.post('/pius', addPiu);

router.post('/units-cards', addUnitCard);

router.post('/components', addComponent);


module.exports = router;