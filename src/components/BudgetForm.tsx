
import React, { useState } from 'react'
import { useBudget } from '../hooks/useContext'

function BudgetForm() {

    const { dispatch } = useBudget()
    const [form, setForm] = useState(0)

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm(e.target.valueAsNumber)
    }

    const isValid = () => isNaN(form) || form <= 0

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        dispatch({ type: "add-budget", payload: { budget: form } })
    }

    return (
        <section className="min-h-screen flex items-center justify-center mx-auto w-full px-6 overflow-hidden absolute z-50">

            <div className="w-full max-w-3xl relative">

                <div className="bg-white/90 backdrop-blur-sm shadow-xl shadow-blue-900/10 px-8 sm:px-14 pt-24 pb-12 relative border border-white">

                    <div className="absolute -top-16 left-1/2 -translate-x-1/2">
                        <div className="bg-[#DCEBFF]  p-4 shadow-md shadow-blue-900/10 rounded-lg">
                            <img
                                src="/Logo.png"
                                alt="Control de Gastos"
                                className="w-24 h-24 object-contain"
                            />
                        </div>
                    </div>

                    {/* Cabecera */}
                    <div className="text-center space-y-4 mb-10">

                        <h1 className="text-3xl sm:text-4xl font-black text-blue-950">
                            Definir presupuesto
                        </h1>

                        <p className="text-gray-500 text-base sm:text-lg leading-relaxed">
                            Establece tu presupuesto mensual para llevar
                            un mejor control de tus gastos.
                        </p>

                    </div>

                    {/* Formulario */}
                    <form
                        className="space-y-6"
                        onSubmit={handleSubmit}
                    >

                        <div className="relative">

                            <input
                                className="w-full border-2 border-blue-100  py-4 pl-5 pr-14 text-gray-800 text-lg outline-none transition-all placeholder:text-gray-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                                type="number"
                                name="budget"
                                min="0"
                                step="0.01"
                                placeholder="Define tu presupuesto"
                                value={form || ''}
                                onChange={handleChange}
                            />

                            <span className="absolute right-5 top-1/2 -translate-y-1/2 text-xl font-bold text-blue-500">
                                €
                            </span>

                        </div>

                        <button
                            className={`w-full py-4 text-white uppercase font-bold tracking-wide transition-all duration-300
                                ${isValid()
                                    ? 'bg-blue-300 cursor-not-allowed'
                                    : 'bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 hover:shadow-lg hover:shadow-blue-600/25 active:scale-[0.99]'
                                }`}
                            disabled={isValid()}
                            type="submit"
                        >
                            Definir presupuesto
                        </button>

                    </form>

                </div>

            </div>

        </section>
    )
}

export default BudgetForm
