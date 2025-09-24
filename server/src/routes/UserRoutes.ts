import { Router } from 'express';
const router = Router();

router.get('/users', (req, res) => {
  res.send([
    { id: 1, name: 'Alice', email: 'alice@example.com' },
    { id: 2, name: 'Bob', email: 'bob@example.com' }
  ]);
});

export default router;
