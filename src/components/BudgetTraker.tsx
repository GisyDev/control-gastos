import { useBudget } from "../hooks/useContext"
import AmountDisplay from "./AmountDisplay"
import { CircularProgressbar, buildStyles } from "react-circular-progressbar"
import "react-circular-progressbar/dist/styles.css";
import { FaWallet, FaShoppingCart, FaPiggyBank } from "react-icons/fa";
import type { IconType } from "react-icons";
import { categories } from "../data/categories";
import { categoryDetails, formatCurrency } from "../utils";


type AmountItem = {
    label: string;
    amount: number;
    icon: IconType;
};


function BudgetTraker() {

    const { state, dispatch, totalAvailable, spentBudget } = useBudget()

    const porcentage = +((spentBudget / state.budget) * 100).toFixed(2)
    const color = porcentage === 100 ? `#DC2626` : '#3b82f6'

    const amounts: AmountItem[] = [
        { label: "Presupuesto", amount: state.budget, icon: FaWallet },
        { label: "Gastado", amount: spentBudget, icon: FaShoppingCart },
        { label: "Disponible", amount: totalAvailable, icon: FaPiggyBank },
    ];

    const getTopCategory = () => {
        const groupCategory = Object.groupBy(state.expenses, (expense) => expense.category)

        const totalsByCategory = Object.entries(groupCategory).map(([key, items]) => ({
            key: Number(key),
            amount: items?.reduce((sum, expense) => sum + expense.amount, 0) ?? 0,
        }));


        const topCategory = totalsByCategory.reduce<{ key: number; amount: number } | null>(
            (max, current) => (!max || current.amount > max.amount ? current : max),
            null
        );

        return topCategory
    }

    const topCategory = getTopCategory()

    console.log(topCategory?.key)

    return (
        <>
            {/* <div className="flex justify-center">
                <CircularProgressbar
                    value={porcentage}
                    text={`${porcentage}% gastado`}
                    styles={buildStyles({
                        textSize: '0.5em',
                        pathTransitionDuration: 0.5,
                        pathColor: color,
                        textColor: color,
                        trailColor: '#F5F5F5',
                        backgroundColor: '#3e98c7',
                    })} />
            </div> */}

            <div className="flex justify-center items-center gap-2 w-full">

                {amounts.map(({ label, amount, icon }) => (
                    <AmountDisplay key={label} label={label} amount={amount} icon={icon} />
                ))}


                {
                    topCategory && <div className="flex items-center gap-4 bg-white px-4 py-4 text-xl w-full">
                        <img className='w-10 rounded-full' src={`icono_${categoryDetails(topCategory.key.toString())?.icon}.svg`} alt="" />
                        <div className="flex flex-col">
                            <p className="text-sm font-bold uppercase tracking-wide text-blue-600">
                                Mayor gasto
                            </p>
                            <p className="text-3xl font-semibold ">{formatCurrency(topCategory.amount)}</p>
                        </div>
                    </div>
                }


            </div>
        </>
    )
}

export default BudgetTraker