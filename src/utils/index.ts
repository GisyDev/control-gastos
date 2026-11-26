import { categories } from "../data/categories";
import { Expense } from "../types";

export const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(amount)
}

export const formatDate = (date: string) => {

    const newDate = new Date(date)

    return new Intl.DateTimeFormat('es-ES', {
        weekday: "long",
        day: "2-digit",
        month: "long",
        year: "numeric"
    }).format(newDate)
}


export const categoryDetails = (categoryId: Expense["category"]) => {
    const findCategoryDetail = categories.find(category => category.id === categoryId)
    return findCategoryDetail
}