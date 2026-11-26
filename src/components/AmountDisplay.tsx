import type { IconType } from "react-icons";
import { formatCurrency } from "../utils";

type AmountDisplayProps = {
    label: string;
    amount: number;
    icon: IconType;
};

export default function AmountDisplay({ label, amount, icon: Icon }: AmountDisplayProps) {
    return (
        <div className="flex w-full items-center gap-4 bg-white px-6 py-4 text-xl">
            <div className="bg-blue-600 p-3 rounded-full">
                <Icon className="size-5 text-white" aria-hidden="true" />
            </div>
            <div className="flex flex-col">
                <span className="text-blue-600 font-bold uppercase text-sm">{label}</span>
                <p className="text-3xl font-semibold ">{formatCurrency(amount)}</p>
            </div>
        </div>
    );
}