import React from "react"
import type { SampleFoodItem } from "../types"

interface FoodCardProps {
    foodCard: SampleFoodItem
    isWinner?: boolean
}

const FoodCard: React.FC<FoodCardProps> = ({ foodCard, isWinner = false }) => {
    return (
        <div
            className={`
      relative p-6 rounded-3xl text-center transition-all duration-500 overflow-hidden
      ${isWinner ? "bg-gradient-to-br from-cute-mint to-white scale-110 shadow-xl border-4 border-cute-mint" : "bg-white shadow-md scale-100 border border-gray-100"}
    `}
        >
            {isWinner && <div className="absolute -top-4 -right-4 text-4xl animate-bounce z-20">🎉</div>}

            <div className="flex justify-center mb-4">
                <div className="relative w-48 h-48 rounded-2xl overflow-hidden shadow-lg animate-pop">
                    <img src={foodCard.img} alt={foodCard.name} className="w-full h-full object-cover" />
                </div>
            </div>

            <h3 className={`font-heading text-xl md:text-3xl ${isWinner ? "text-green-600 font-bold" : "text-cute-text"}`}>{foodCard.name}</h3>
        </div>
    )
}

export default FoodCard
