import bcrypt from 'bcryptjs';
import crypto from 'crypto';
import { userRepository } from '../repositories/userRepository.js';
import { groupRepository } from '../repositories/groupRepository.js';
import { expenseRepository } from '../repositories/expenseRepository.js';
import { receiptRepository } from '../repositories/receiptRepository.js';
import { settlementRepository } from '../repositories/settlementRepository.js';
import { balanceRepository } from '../repositories/balanceRepository.js';
import { activityRepository } from '../repositories/activityRepository.js';
import { notificationRepository } from '../repositories/notificationRepository.js';
import { expenseService } from '../services/expenseService.js';
import { settlementService } from '../services/settlementService.js';

export const authController = {
  async register(req, res, next) {
    try {
      const { name, shortName, email, password, avatarUrl, phone, bankDetails } = req.body;
      if (!name || !email || !password) {
        return res.status(400).json({ success: false, message: 'Name, email, and password are required.' });
      }

      const existing = await userRepository.findByEmail(email);
      if (existing) {
        return res.status(409).json({ success: false, message: 'An account with this email already exists.' });
      }

      const salt = await bcrypt.genSalt(10);
      const passwordHash = await bcrypt.hash(password, salt);

      const user = await userRepository.createUser({
        name, shortName, email, passwordHash, avatarUrl, phone, bankDetails
      });

      res.status(201).json({ success: true, data: user });
    } catch (err) {
      next(err);
    }
  },

  async login(req, res, next) {
    try {
      const { email, password } = req.body;
      if (!email || !password) {
        return res.status(400).json({ success: false, message: 'Email and password are required.' });
      }

      const user = await userRepository.findByEmail(email);
      if (!user) {
        return res.status(401).json({ success: false, message: 'Invalid email or password.' });
      }

      const isMatch = await bcrypt.compare(password, user.password_hash);
      if (!isMatch) {
        return res.status(401).json({ success: false, message: 'Invalid email or password.' });
      }

      // Generate secure refresh token hash
      const rawToken = crypto.randomBytes(32).toString('hex');
      const tokenHash = crypto.createHash('sha256').update(rawToken).digest('hex');
      const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);

      const session = await userRepository.createSession({
        userId: user.id,
        refreshTokenHash: tokenHash,
        ipAddress: req.ip,
        userAgent: req.headers['user-agent'],
        expiresAt
      });

      const { password_hash, ...safeUser } = user;
      res.json({
        success: true,
        data: {
          user: safeUser,
          sessionId: session.id,
          refreshToken: rawToken
        }
      });
    } catch (err) {
      next(err);
    }
  }
};

export const groupController = {
  async listUserGroups(req, res, next) {
    try {
      const userId = req.query.userId || req.headers['x-user-id'];
      if (!userId) {
        return res.status(400).json({ success: false, message: 'User ID is required.' });
      }
      const groups = await groupRepository.listGroupsForUser(userId);
      res.json({ success: true, data: groups });
    } catch (err) {
      next(err);
    }
  },

  async getGroup(req, res, next) {
    try {
      const group = await groupRepository.findById(req.params.groupId);
      if (!group) return res.status(404).json({ success: false, message: 'Group not found.' });
      const members = await groupRepository.getMembers(req.params.groupId);
      res.json({ success: true, data: { ...group, members } });
    } catch (err) {
      next(err);
    }
  },

  async createGroup(req, res, next) {
    try {
      const group = await groupRepository.createGroup(req.body);
      res.status(201).json({ success: true, data: group });
    } catch (err) {
      next(err);
    }
  },

  async addMember(req, res, next) {
    try {
      const member = await groupRepository.addMember({
        groupId: req.params.groupId,
        userId: req.body.userId,
        role: req.body.role || 'MEMBER'
      });
      res.status(201).json({ success: true, data: member });
    } catch (err) {
      next(err);
    }
  }
};

export const expenseController = {
  async listGroupExpenses(req, res, next) {
    try {
      const expenses = await expenseRepository.listByGroupId(req.params.groupId);
      res.json({ success: true, data: expenses });
    } catch (err) {
      next(err);
    }
  },

  async getExpense(req, res, next) {
    try {
      const expense = await expenseRepository.findById(req.params.expenseId);
      if (!expense) return res.status(404).json({ success: false, message: 'Expense not found.' });
      const shares = await expenseRepository.getExpenseShares(req.params.expenseId);
      const items = await expenseRepository.getExpenseItems(req.params.expenseId);
      res.json({ success: true, data: { ...expense, shares, items } });
    } catch (err) {
      next(err);
    }
  },

  async createExpense(req, res, next) {
    try {
      const result = await expenseService.createExpenseWithSplits(req.body);
      res.status(201).json({ success: true, data: result });
    } catch (err) {
      next(err);
    }
  }
};

export const balanceController = {
  async getGroupBalances(req, res, next) {
    try {
      const balances = await balanceRepository.getGroupBalances(req.params.groupId);
      res.json({ success: true, data: balances });
    } catch (err) {
      next(err);
    }
  },

  async getUserBalances(req, res, next) {
    try {
      const userId = req.params.userId;
      const balances = await balanceRepository.getUserTotalBalances(userId);
      res.json({ success: true, data: balances });
    } catch (err) {
      next(err);
    }
  }
};

export const settlementController = {
  async listSettlements(req, res, next) {
    try {
      const settlements = await settlementRepository.listByGroupId(req.params.groupId, req.query.status);
      res.json({ success: true, data: settlements });
    } catch (err) {
      next(err);
    }
  },

  async calculateOptimized(req, res, next) {
    try {
      const balances = await balanceRepository.getGroupBalances(req.params.groupId);
      const optimized = settlementService.calculateOptimizedSettlements(balances);
      res.json({ success: true, data: optimized });
    } catch (err) {
      next(err);
    }
  },

  async recordPayment(req, res, next) {
    try {
      const payment = await settlementService.recordSettlementPayment(req.body);
      res.status(201).json({ success: true, data: payment });
    } catch (err) {
      next(err);
    }
  }
};

export const historyController = {
  async listGroupHistory(req, res, next) {
    try {
      const history = await activityRepository.listByGroupId(req.params.groupId, parseInt(req.query.limit || '50', 10));
      res.json({ success: true, data: history });
    } catch (err) {
      next(err);
    }
  }
};

export const notificationController = {
  async listNotifications(req, res, next) {
    try {
      const userId = req.query.userId || req.headers['x-user-id'];
      if (!userId) return res.status(400).json({ success: false, message: 'User ID is required.' });
      const notifications = await notificationRepository.listForUser(userId);
      res.json({ success: true, data: notifications });
    } catch (err) {
      next(err);
    }
  },

  async markRead(req, res, next) {
    try {
      const updated = await notificationRepository.markAsRead(req.params.notificationId, req.body.userId);
      res.json({ success: true, data: updated });
    } catch (err) {
      next(err);
    }
  }
};
