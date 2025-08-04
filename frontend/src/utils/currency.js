// NPR Currency formatting utility
export const formatNPR = (amount) => {
    if (amount === null || amount === undefined) return 'Rs. 0.00';
    
    return new Intl.NumberFormat('en-NP', {
        style: 'currency',
        currency: 'NPR',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(amount);
};

// Convert USD to NPR (if needed for existing data)
export const convertUSDToNPR = (usdAmount) => {
    // Approximate conversion rate (you can update this)
    const conversionRate = 130; // 1 USD = ~130 NPR
    return usdAmount * conversionRate;
}; 