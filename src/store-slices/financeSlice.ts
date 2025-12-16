import { createSlice, nanoid, type PayloadAction } from "@reduxjs/toolkit";

export type TransactionType = 'income' | 'expense';

export type Transaction = {
    id: string;
    type: TransactionType;
    amount: number;
    category: string;
    note?: string;
    createdAt: string;
};

type FinanceState = {
    transactions: Transaction[];
}

const initialState: FinanceState = {
    transactions: [],
}

type AddTransactionPayload = {
    type: TransactionType;
    amount: number;
    category: string;
    note?: string;
}

const financeSlice = createSlice({
    name: 'finance',
    initialState,
    reducers: {
        addTransaction: {
            reducer(state, action: PayloadAction<Transaction>) {
                state.transactions.unshift(action.payload);
            },
            prepare(payload: AddTransactionPayload) {
                return {
                    payload: {
                        id: nanoid(),
                        createdAt: new Date().toISOString(),
                        ...payload,
                    },
                };
            },
        },
        removeTransaction(state, action: PayloadAction<string>) {
            state.transactions = state.transactions.filter(
                (t) => t.id !== action.payload
        );},
        clearAll(state) {
            state.transactions = [];
        }
    },
});

export const {addTransaction, removeTransaction, clearAll} = financeSlice.actions;
export default financeSlice.reducer