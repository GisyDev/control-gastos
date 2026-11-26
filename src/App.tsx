
import './App.css'
import BudgetForm from './components/BudgetForm';
import BudgetTraker from './components/BudgetTraker';
import { useBudget } from './hooks/useContext';
import ExpenseModal from './components/ExpensiveModal';
import ExpensiveList from './components/ExpensiveList';
import { useEffect } from 'react';
import ExpensiveFilter from './components/ExpensiveFilter';


function App() {

  const { state } = useBudget()

  const isValidBudget = () => {
    return state.budget > 0
  }

  useEffect(() => {
    localStorage.setItem("budget", JSON.stringify(state.budget))
    localStorage.setItem("expense", JSON.stringify(state.expenses))
  }, [state.budget, state.expenses]);

  return (
    <>
      {/* <header className='bg-blue-600 py-8 max-h-72 mb-5'>
        <h1 className=' uppercase text-center text-white font-black text-4xl'> Planificador de gastos</h1>
      </header> */}
      <main className='w-full h-dvh py-10'>

        {!isValidBudget()
          ? <BudgetForm />
          : <section className='max-w-5xl mx-auto flex flex-col gap-3'>
            <h2 className='text-5xl text-gray-600 font-bold pb-5 uppercase'>Control de gastos</h2>
            <article className='flex'>
              <BudgetTraker />
            </article>

            <article className='flex justify-center gap-3 w-full h-full'>
              <ExpensiveList />
              <ExpensiveFilter />
            </article>

            <ExpenseModal />

          </section>
        }

      </main >
    </>

  )
}

export default App
