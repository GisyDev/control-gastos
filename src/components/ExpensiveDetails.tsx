import { useBudget } from "../hooks/useContext"
import { Expense } from "../types"
import { categoryDetails, formatCurrency, formatDate } from "../utils/index"
import {
    LeadingActions,
    SwipeableListItem,
    SwipeAction,
    TrailingActions,
} from "react-swipeable-list"
import "react-swipeable-list/dist/styles.css"

type ExpensiveDetailsProps = {
    expense: Expense
}

function ExpensiveDetails({ expense }: ExpensiveDetailsProps) {





    return (
        <>
            <div className="flex items-center w-full px-8">
                <div className="flex items-center gap-6 w-full ">
                    <img
                        className="w-16"
                        src={`icono_${categoryDetails(expense.category)?.icon}.svg`}
                        alt=""
                        draggable={false}
                    />
                    <div className="flex flex-col justify-center">
                        <p className="uppercase font-bold text-gray-500">{categoryDetails(expense.category)?.name}</p>
                        <p>{expense.expensiveName}</p>
                        <small className="text-gray-500 text-sm font-semibold">{formatDate(expense.date!.toString())}</small>
                    </div>
                </div>
                <p className="text-xl font-bold">{formatCurrency(expense.amount)}</p>
            </div>

        </>
    )
}

export default ExpensiveDetails 