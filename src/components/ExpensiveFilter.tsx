import { categories } from '../data/categories'
import { useBudget } from '../hooks/useContext'
import { categoryDetails } from '../utils'
import ExpensiveDetails from "./ExpensiveDetails"


function ExpensiveFilter() {

    const { dispatch, state } = useBudget()


    return (
        <div className='flex flex-col bg-white rounded-lg p-5 gap-2 w-2/5'>
            <label className='text-center uppercase font-bold'>Filtrar Gastos</label>
            <hr />
            <div className='flex flex-col gap-3'>
                {categories.map((category) => {
                    const background = state.filter.includes(category.id) ? "bg-blue-600/20" : "" 
                    return <button key={category.id} className={`flex justify-between items-center p-2 w-full rounded ${background}`} 
                    onClick={() => dispatch({ type: "add-filter-category", payload: { filter: category.id } })}>
                        <div className="flex center-items gap-3">
                            <img className='w-10' src={`icono_${category.icon}.svg`} alt="" />
                            <div className="flex flex-col justify-center items">
                                <p className=" text-sm font-bold text-gray-500">{category.name}</p>
                            </div>
                        </div>
                    </button>
                })}
            </div>


        </div>
    )
}

export default ExpensiveFilter