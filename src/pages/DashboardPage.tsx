import { useMemo } from "react";
import TransactionForm from "../components/TransactionForm"
import { useAppSelector } from "../hooks"
import TransactionList from "../components/TransactionList";


const DashboardPage = () => {
  const transactions = useAppSelector((s) => s.finance.transactions);

  const {balance, income, expense} = useMemo(() => {
    let income = 0;
    let expense = 0;

    for (const t of transactions) {
      if (t.type === 'income') {
        income += t.amount;
      } else {
        expense += t.amount;
      }
    }
    return {balance: income - expense, income, expense};
  }, [transactions]);

  return (
    <div className="dashboard-grid">
      <div className="card card-form">
        <div className="card-title">Новая транзакция</div>
        <TransactionForm/>
      </div>

      <div className="card card-balance">
        <h2 className="card-title">Баланс</h2>
        <div className="balance-main">
          <span>Текущий баланс</span>
          <span className={balance >= 0 ? 'balance-value positive' : 'balance-value negative'}>{balance.toFixed(2)}₽</span>
        </div>
      </div>

      <div className="balance-details">
        <div className="balance-detail-item">
          <span className="label">Доходы</span>
          <span className="value positive">+{income.toFixed(2)} ₽</span>
        </div>
        <div className="balance-detail-item">
          <span className="label">Расходы</span>
          <span className="value positive">-{expense.toFixed(2)} ₽</span>
        </div>
      </div>
      <div className="card card-list">
        <h2 className="card-title">История</h2>
        <TransactionList/>
      </div>
    </div>
  )
}

export default DashboardPage
