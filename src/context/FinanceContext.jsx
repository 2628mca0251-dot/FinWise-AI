import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { useAuth } from './AuthContext';
import apiClient from '../services/apiClient';
import {
  buildCategoryBreakdown,
  buildMonthlyCashflowSeries,
  summarizeTransactions,
} from '../utils/reportCalculations';

const FinanceContext = createContext(null);
const EMPTY_TRANSACTIONS = [];
const EMPTY_BUDGETS = [];
const EMPTY_GOALS = [];

function normalizeTransaction(transaction) {
  const parsedDate = new Date(transaction.date);
  return {
    ...transaction,
    id: String(transaction._id || transaction.id),
    amount: Number(transaction.amount),
    date: Number.isNaN(parsedDate.getTime())
      ? ''
      : parsedDate.toISOString().slice(0, 10),
    description: transaction.description || '',
    paymentMethod: transaction.paymentMethod || '',
  };
}

function normalizeBudget(budget) {
  const amount = Number(budget.amount);
  const spent = Number(budget.spent);
  const id = budget._id || budget.id;
  return {
    ...budget,
    id: id ? String(id) : '',
    amount,
    spent,
    remaining: Number(budget.remaining),
    percentage: Number(budget.percentage),
    isExceeded: Boolean(budget.isExceeded),
    status: budget.status,
  };
}

function normalizeGoal(goal) {
  const id = goal._id || goal.id;
  return {
    ...goal,
    id: id ? String(id) : '',
    targetAmount: Number(goal.targetAmount),
    currentAmount: Number(goal.currentAmount),
  };
}

export function FinanceProvider({ children }) {
  const { isAuthenticated } = useAuth();
  const [transactions, setTransactions] = useState(EMPTY_TRANSACTIONS);
  const [budgets, setBudgets] = useState(EMPTY_BUDGETS);
  const [goals, setGoals] = useState(EMPTY_GOALS);
  const [isLoading, setIsLoading] = useState(false);
  const loaded = useRef(false);

  const loadData = useCallback(async () => {
    if (!isAuthenticated || loaded.current) return;
    setIsLoading(true);
    try {
      const [txRes, budgetRes, goalRes] = await Promise.all([
        apiClient.get('/transactions'),
        apiClient.get('/budgets'),
        apiClient.get('/goals'),
      ]);
      setTransactions((txRes.data?.transactions || []).map(normalizeTransaction));
      setBudgets((budgetRes.data?.budgets || []).map(normalizeBudget));
      setGoals((goalRes.data?.goals || []).map(normalizeGoal));
      loaded.current = true;
    } catch (err) {
      console.error('Failed to load finance data', err);
    } finally {
      setIsLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const value = useMemo(
    () => ({
      transactions,
      budgets,
      goals,
      isLoading,
      reload: loadData,
    }),
    [transactions, budgets, goals, isLoading, loadData],
  );

  return (
    <FinanceContext.Provider value={value}>{children}</FinanceContext.Provider>
  );
}

export function useFinance() {
  const ctx = useContext(FinanceContext);
  if (!ctx) throw new Error('useFinance must be used inside FinanceProvider');
  return ctx;
}
