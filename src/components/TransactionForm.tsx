import { useForm } from "react-hook-form";
import { useAppDispatch } from "../hooks";
import { addTransaction, type TransactionType } from "../store-slices/financeSlice"

type TransactionFormValues = {
    type: TransactionType;
    amount: string;
    category: string;
    note?: string;
} 
const TransactionForm = () => {
    const dispatch = useAppDispatch();
    const {register, handleSubmit, reset, formState} = useForm<TransactionFormValues>({
        defaultValues: {
            type: 'income',
            amount: '',
            category: '',
            note: '',
        }
    });

    const onSubmit = (data: TransactionFormValues) => {
        const amountNumber = Number(data.amount);

        if (Number.isNaN(amountNumber) || amountNumber <= 0) {
            return
        }

        dispatch(
            addTransaction({
                type: data.type,
                amount: amountNumber,
                category: data.category || (data.type === 'income' ? 'Доход' : 'Расход'),
                note: data.note
            })
        );

        reset({type: data.type, amount: '', category: '', note: ''})
    }
  return (
    <form className="form" onSubmit={handleSubmit(onSubmit)}>
        <div className="form-field-inline">
            <label className="form-field">
                <span>Тип</span>
                <select {...register('type')}>
                    <option value="income">Доход</option>
                    <option value="expense">Расход</option>
                </select>
            </label>
            <label className="form-field">
                <span>Сумма</span>
                <input type="number" step="0.1" placeholder="1000" {...register('amount', {
                    required: 'Введите сумму',
                    validate: (v) => Number(v) > 0 || 'Сумма должна быть больше чем ноль',
                })}/>
                {formState.errors.amount && (
                    <span className="form-error">
                        {formState.errors.amount.message}
                    </span>
                )}
            </label>
        </div>
        <label className="form-field">
            <span>Категория</span>
            <input placeholder="Еда, зарплата, покупки" {...register('category')}/>
        </label>

        <label className="form-field">
            <span>Заметка</span>
            <textarea placeholder="По желанию" {...register('note')} rows={2}></textarea>
        </label>

        <button className="btn btn-primary full-width">
            Добавить
        </button>
    </form>
  )
}

export default TransactionForm
