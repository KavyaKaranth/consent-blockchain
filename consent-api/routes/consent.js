const express = require('express');
const router = express.Router();
const { submitTx, evaluateTx } = require('../fabric');

// Grant consent
router.post('/grant', async (req, res) => {
  try {
    const { id, user, purpose } = req.body;

    const payload = JSON.stringify({
      user,
      purpose,
      status: 'active'
    });

    const result = await submitTx('GrantConsent', id, payload);

    res.json({ message: result || 'Consent granted' });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Query consent
router.get('/:id', async (req, res) => {
  try {
    const result = await evaluateTx('QueryConsent', req.params.id);

    res.json(JSON.parse(result));

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Revoke consent
router.post('/revoke/:id', async (req, res) => {
  try {
    const result = await submitTx('RevokeConsent', req.params.id);

    res.json({ message: result || 'Consent revoked' });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
