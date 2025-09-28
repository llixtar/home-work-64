import { Router } from 'express';
import Item from '../models/Item.js';

const router = Router();

router.get('/', async (req, res, next) => {
  try {
    const items = await Item.find().sort({ createdAt: -1 }).lean();
    res.render('ejs/items.ejs', { title: 'Список товарів', items });
  } catch (err) {
    next(err);
  }
});

export default router;
