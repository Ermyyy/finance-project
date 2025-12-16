import { useAppDispatch, useAppSelector } from "../hooks"
import { clearAll, removeTransaction } from "../store-slices/financeSlice";


const TransactionList = () => {
    const dispatch = useAppDispatch();
    const transactions = useAppSelector((s) => s.finance.transactions)

    if (transactions.length === 0) {
        return <p className="muted">транзакция пока нет. Добавь первую!🥳</p>
    }
  return (
    <div>
      <div className="list-actions">
        <button className="btn btn-outline small" onClick={() => dispatch(clearAll())}>Очистить всё</button>
        <ul className="transaction-list">
            {transactions.map((t) => {
                const date = new Date(t.createdAt);
                const formatted = date.toLocaleString('ru-Ru', {
                    day: '2-digit',
                    month: '2-digit',
                    hour: '2-digit',
                    minute: '2-digit',
                })
                const sign = t.type == 'income' ? '+' : '-'
                return (
                    <li className="transaction-item" key={t.id}>
                        <div className="transaction-main">
                            <div className="transaction-row-top">
                                <span className={t.type === 'income' ? 'transaction-amount positive' : 'transaction-amount negative'}>{sign} {t.amount.toFixed(2)} ₽</span>
                                <button className="btn-icon" onClick={() => dispatch(removeTransaction(t.id))} title="Удалить">×</button>
                            </div>
                            <div className="transaction-meta">
                                <span className="category">{t.category}</span>
                                {t.note && <span className="note">{t.note}</span>}
                            </div>
                        </div>
                        <div className="transaction-date">{formatted}</div>
                    </li>
                )
            })}
        </ul>
      </div>
    </div>
  )
}

export default TransactionList
