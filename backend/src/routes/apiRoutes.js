import express from 'express';
import {
  authController,
  groupController,
  expenseController,
  balanceController,
  settlementController,
  historyController,
  notificationController
} from '../controllers/apiControllers.js';
import { testConnection } from '../config/database.js';

const router = express.Router();

// Health & Database Connection Status Check
router.get('/health', async (req, res) => {
  const dbStatus = await testConnection();
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    database: dbStatus
  });
});

// Authentication routes
router.post('/auth/register', authController.register);
router.post('/auth/login', authController.login);

// Groups routes
router.get('/groups', groupController.listUserGroups);
router.post('/groups', groupController.createGroup);
router.get('/groups/:groupId', groupController.getGroup);
router.post('/groups/:groupId/members', groupController.addMember);

// Expenses routes
router.get('/groups/:groupId/expenses', expenseController.listGroupExpenses);
router.post('/expenses', expenseController.createExpense);
router.get('/expenses/:expenseId', expenseController.getExpense);

// Balances routes
router.get('/groups/:groupId/balances', balanceController.getGroupBalances);
router.get('/users/:userId/balances', balanceController.getUserBalances);

// Settlements routes
router.get('/groups/:groupId/settlements', settlementController.listSettlements);
router.get('/groups/:groupId/settlements/optimize', settlementController.calculateOptimized);
router.post('/settlements/payments', settlementController.recordPayment);

// Activity History
router.get('/groups/:groupId/history', historyController.listGroupHistory);

// Notifications
router.get('/notifications', notificationController.listNotifications);
router.patch('/notifications/:notificationId/read', notificationController.markRead);

export default router;
