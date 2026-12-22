import { createContext, useContext, useMemo, useState } from 'react';

const PlansContext = createContext(null);

export function PlansProvider({ children }) {
  const [plans, setPlans] = useState([]);
  const [activePlanId, setActivePlanId] = useState(null);

  const value = useMemo(
    () => ({
      plans,
      activePlanId,
      setActivePlanId,
      addPlan: (plan) => setPlans((prev) => [...prev, plan]),
    }),
    [plans, activePlanId],
  );

  return (
    <PlansContext.Provider value={value}>{children}</PlansContext.Provider>
  );
}

export function usePlans() {
  const ctx = useContext(PlansContext);
  if (!ctx) throw new Error('usePlans must be used inside PlansProvider');
  return ctx;
}
