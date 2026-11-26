import { SwipeableList, Type as ListType, SwipeableListItem, LeadingActions, SwipeAction, TrailingActions } from "react-swipeable-list"
import "react-swipeable-list/dist/styles.css"
import { useBudget } from "../hooks/useContext"
import { Expense } from "../types"
import ExpensiveDetails from "./ExpensiveDetails"

function ExpensiveList() {

    const { state, dispatch } = useBudget()

    const filterCategory = state.filter.length === 0
        ? state.expenses
        : state.expenses.filter((expense) => state.filter.includes(expense.category))

    // Reciben el id como parámetro
    const leadingActions = (id: Expense['id']) => (
        <LeadingActions>
            <SwipeAction
                onClick={() => {
                    dispatch({ type: "show-modal" })
                    dispatch({ type: "get-id-expense", payload: { expensiveId: id } })
                }}
            >
                Actualizar
            </SwipeAction>
        </LeadingActions>
    )

    const trailingActions = (id: Expense['id']) => (
        <TrailingActions>
            <SwipeAction
                destructive={true}
                onClick={() => dispatch({ type: "remove-expense", payload: { id } })}
            >
                Eliminar
            </SwipeAction>
        </TrailingActions>
    )

    return (
        <div className="flex bg-white w-full py-6">
            {
                filterCategory.length !== 0 ? (

                    <SwipeableList
                        className="flex flex-col gap-8 overflow-hidden w-full "
                        type={ListType.IOS}
                        fullSwipe={true}
                        threshold={0.25}
                    >
                        {filterCategory.map((expense) => (
                            <SwipeableListItem
                                className="w-full "
                                key={expense.id}
                                leadingActions={leadingActions(expense.id)}
                                trailingActions={trailingActions(expense.id)}
                            >
                                <ExpensiveDetails expense={expense} />
                            </SwipeableListItem>
                        ))}
                    </SwipeableList>

                ) : (
                    state.filter.length === 0 ? (
                        <div className="m-auto text-center">
                            <h1 className="text-xl font-semibold">Aún no tienes gastos</h1>
                            <p className="text-gray-500 text-sm">Registra tu primer gasto para empezar a controlar tus presupuestos</p>
                        </div>
                    ) : (
                        <div className="m-auto text-center">
                            <h1 className="text-xl font-semibold">No hay gastos en las categorías filtradas</h1>
                        </div>
                    )
                )
            }
        </div>
    )
}

export default ExpensiveList