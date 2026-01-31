import React, { useState } from "react"
import Button from "./components/Button"
import FoodCard from "./components/FoodCard"
import { AppState, type SampleFoodItem } from "./types"
import { Dices, Rocket, RotateCcw, ScrollText } from "lucide-react"
import { SAMPLE_FOOD_ITEMS } from "./assets/data"

const App: React.FC = () => {
    const [appState, setAppState] = useState<AppState>(AppState.IDLE)
    const [foodList] = useState<SampleFoodItem[]>(SAMPLE_FOOD_ITEMS)
    const [selectedFood, setSelectedFood] = useState<SampleFoodItem | null>(null)
    const [tempSelection, setTempSelection] = useState<SampleFoodItem>({ id: "", name: "", img: "" })

    const handleStart = () => {
        setAppState(AppState.READY)
    }

    const handleBackToList = () => {
        setAppState(AppState.READY)
        setSelectedFood(null)
    }

    const handleSpin = () => {
        if (foodList.length === 0) return
        setAppState(AppState.SPINNING)
        setSelectedFood(null)

        let speed = 50
        const maxDuration = 3000 // 3 seconds spin
        const startTime = Date.now()

        const spinInterval = () => {
            const randomItem = foodList[Math.floor(Math.random() * foodList.length)]
            setTempSelection(randomItem)

            const elapsedTime = Date.now() - startTime

            if (elapsedTime < maxDuration) {
                // Slow down gradually
                if (elapsedTime > maxDuration * 0.6) speed += 10
                if (elapsedTime > maxDuration * 0.8) speed += 20
                setTimeout(spinInterval, speed)
            } else {
                // Final pick
                const finalPick = foodList[Math.floor(Math.random() * foodList.length)]
                setSelectedFood(finalPick)
                setAppState(AppState.RESULT)

                // Trigger Image Generation
            }
        }

        spinInterval()
    }

    return (
        <div className="min-h-screen relative overflow-hidden flex flex-col items-center py-10 px-4">
            <header className="text-center mb-8 z-10">
                <h1 className="text-4xl md:text-5xl font-heading font-bold text-cute-text mb-2 drop-shadow-sm">
                    Măm Măm <span className="text-cute-pink-dark">Random</span>
                </h1>
                <p className="text-gray-500 font-body text-lg">Không biết ăn gì? Để vũ trụ (và AI) quyết định! 🍱</p>
            </header>

            <main className="w-full max-w-md z-10 flex flex-col items-center">
                {/* Step 1: Welcome / IDLE */}
                {appState === AppState.IDLE && (
                    <div className="w-full bg-white/80 backdrop-blur-sm p-10 rounded-3xl shadow-xl border-2 border-white flex flex-col items-center text-center animate-pop gap-6">
                        <div className="w-32 h-32 bg-cute-yellow rounded-full flex items-center justify-center mb-2 animate-bounce-slow shadow-inner">
                            <span className="text-6xl">😋</span>
                        </div>
                        <div>
                            <h2 className="text-2xl font-heading text-cute-text font-bold">Bạn đang đói bụng?</h2>
                            <p className="text-gray-500 mt-2">
                                Chúng mình có danh sách <span className="font-bold text-cute-pink-dark">{foodList.length} món ngon</span> đang chờ bạn chọn!
                            </p>
                        </div>

                        <Button onClick={handleStart} className="w-full py-4 text-xl shadow-cute-pink/50 animate-wiggle">
                            Tìm món ăn ngay <Rocket />
                        </Button>
                    </div>
                )}

                {/* Step 2: Ready & Spin */}
                {(appState === AppState.READY || appState === AppState.SPINNING) && (
                    <div className="w-full flex flex-col items-center animate-pop">
                        <div className="bg-white p-6 rounded-3xl shadow-lg border-2 border-cute-blue w-full mb-6 relative overflow-hidden min-h-[250px] flex items-center justify-center">
                            {appState === AppState.SPINNING ? (
                                <div className="text-center">
                                    <img className="h-64 w-80 mb-4 animate-bounce object-cover rounded-2xl" src={tempSelection.img} alt="Spinning" />
                                    <div className="text-3xl font-bold text-cute-pink-dark font-heading">{tempSelection.name}</div>
                                </div>
                            ) : (
                                <div className="text-center w-full h-full flex flex-col">
                                    <p className="text-gray-400 mb-4 text-sm uppercase tracking-wider font-bold">Thực đơn hôm nay</p>
                                    <div className="flex flex-wrap justify-center gap-2 overflow-y-auto custom-scrollbar p-2 max-h-96">
                                        {foodList.map((f, i) => (
                                            <div
                                                key={i}
                                                className="text-sm bg-gray-50 text-gray-600 px-3 py-1.5 rounded-full border border-gray-100 shadow-sm hover:scale-105 transition-transform cursor-default flex items-center gap-2"
                                            >
                                                <img src={f.img} alt={f.name} className="w-20 h-12 object-cover rounded-xl" />
                                                <span> {f.name}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        <Button onClick={handleSpin} disabled={appState === AppState.SPINNING} className="w-full py-4 text-xl shadow-cute-pink/50">
                            {appState === AppState.SPINNING ? (
                                "Đang quay..."
                            ) : (
                                <>
                                    Quay ngẫu nhiên! <Dices />
                                </>
                            )}
                        </Button>
                    </div>
                )}

                {/* Step 3: Result */}
                {appState === AppState.RESULT && selectedFood && (
                    <div className="w-full flex flex-col items-center animate-pop">
                        <div className="mb-8 w-full">
                            <div className="text-center mb-6">
                                <h2 className="text-2xl font-heading text-cute-text">Hôm nay ăn món:</h2>
                            </div>
                            <FoodCard foodCard={selectedFood} isWinner={true} />
                        </div>

                        <div className="flex gap-4 w-full">
                            <Button onClick={handleBackToList} variant="secondary" className="flex-1 text-base">
                                Danh sách
                                <ScrollText />
                            </Button>
                            <Button onClick={handleSpin} variant="primary" className="flex-1 text-base">
                                Quay tiếp <RotateCcw />
                            </Button>
                        </div>
                    </div>
                )}
            </main>
        </div>
    )
}

export default App
