async function analyzeMarket(price, volume) {
    if (price > 65000 && volume > 1000000) {
        return "Bullish trend detected. Consider holding or buying.";
    } else {
        return "Market uncertain. Monitor for changes.";
    }
}

async function runAnalysis() {
    const price = 68000
    const volume = 2000000

    const result = await analyzeMarket(price, volume)
    console.log("AI Market Insight:", result)
}

runAnalysis()
