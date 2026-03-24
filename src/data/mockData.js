export const mockUserData = {
  name: "Lucas Weidmann",
  avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Lucas",
  totalBalance: 12458.50,
  monthlyIncome: 5230.00,
  monthlyExpense: 2890.75,
};

export const cards = [
  {
    id: 1,
    cardNumber: "•••• •••• •••• 4829",
    cardHolder: "LUCAS WEIDMANN",
    expiryDate: "12/26",
    type: "credit",
    balance: 8500.00,
    color: "gradient-primary",
  },
  {
    id: 2,
    cardNumber: "•••• •••• •••• 7421",
    cardHolder: "LUCAS WEIDMANN",
    expiryDate: "08/25",
    type: "debit",
    balance: 3958.50,
    color: "gradient-secondary",
  },
];

export const chartData = [
  { month: "Jan", revenue: 4200, expenses: 2200 },
  { month: "Feb", revenue: 3800, expenses: 2290 },
  { month: "Mar", revenue: 2200, expenses: 9200 },
  { month: "Apr", revenue: 2290, expenses: 3200 },
  { month: "May", revenue: 2000, expenses: 1398 },
  { month: "Jun", revenue: 2181, expenses: 9800 },
  { month: "Jul", revenue: 2500, expenses: 3800 },
];

export const pieChartData = [
  { name: "Transferências", value: 35, color: "#0EA5E9" },
  { name: "Saques", value: 25, color: "#00D9A3" },
  { name: "Assinaturas", value: 20, color: "#7C3AED" },
  { name: "Contas", value: 15, color: "#F59E0B" },
  { name: "Outros", value: 5, color: "#9CA3AF" },
];

export const transactions = [
  {
    id: 1,
    name: "Netflix",
    type: "subscription",
    date: "Today",
    amount: -14.99,
    icon: "subscription",
  },
  {
    id: 2,
    name: "Salário Recebido",
    type: "income",
    date: "Mar 20",
    amount: 5230.00,
    icon: "income",
  },
  {
    id: 3,
    name: "Supermercado Carrefour",
    type: "expense",
    date: "Mar 19",
    amount: -125.50,
    icon: "shopping",
  },
  {
    id: 4,
    name: "Transferência Enviada",
    type: "transfer",
    date: "Mar 18",
    amount: -500.00,
    icon: "transfer",
  },
  {
    id: 5,
    name: "Spotify",
    type: "subscription",
    date: "Mar 17",
    amount: -9.99,
    icon: "subscription",
  },
  {
    id: 6,
    name: "Uber",
    type: "expense",
    date: "Mar 16",
    amount: -32.45,
    icon: "transport",
  },
];
