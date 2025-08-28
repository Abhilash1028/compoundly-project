// src/utils/interestCalculator.js
export function calculateInterest(fromDate, toDate, amount, interestRate) {
    const months = [30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30];
    
    let today = new Date(toDate);
    let inputDate = new Date(fromDate);
    let interestMonth, interestDate, interestYear;
    
    let interestDetails = {
      date: inputDate.getDate(),
      month: inputDate.getMonth() + 1,
      year: inputDate.getFullYear()
    };
    
    let currentYear = today.getFullYear();
    let currentMonth = today.getMonth() + 1;
    let currentDay = today.getDate();
    let overallInterest = 0;
  
    if (interestDetails.year > currentYear || 
        (interestDetails.month > currentMonth && interestDetails.year === currentYear) ||
        (interestDetails.date > currentDay && interestDetails.month === currentMonth && interestDetails.year === currentYear)) {
      return { 
        interest: 0, 
        totalAmount: amount, 
        duration: 'Invalid date range' 
      };
    }
    
    interestYear = currentYear - interestDetails.year;
    if (currentMonth >= interestDetails.month) {
      interestMonth = currentMonth - interestDetails.month;
    } else {
      interestYear--;
      interestMonth = 12 + currentMonth - interestDetails.month;
    }
    
    if (currentDay >= interestDetails.date) {
      interestDate = currentDay - interestDetails.date;
    } else {
      interestMonth--;
      let days = months[currentMonth - 2] || 30;
      interestDate = days + currentDay - interestDetails.date;
      if (interestMonth < 0) {
        interestMonth = 11;
        interestYear--;
      }
    }
  
    // Calculator
    if (interestYear === 0) {
      let days = (interestMonth * 30) + interestDate;
      let dayInterest = (amount / 100 * interestRate) / 30;
      overallInterest += days * dayInterest;
      amount += days * dayInterest;
    } else {
      for (let i = interestYear; i >= 0; i--) {
        if (i > 1) {
          overallInterest += (amount / 100) * interestRate * 12;
          amount += (amount / 100) * interestRate * 12;
        } else if (i === 1 && interestMonth === 0) {
          let days = 360 + interestDate;
          let dayInterest = ((amount / 100) * interestRate) / 30;
          overallInterest += days * dayInterest;
          amount += days * dayInterest;
        } else if (i === 1 && interestMonth >= 1) {
          overallInterest += (amount / 100) * interestRate * 12;
          amount += (amount / 100) * interestRate * 12;
        } else if (i === 0 && interestMonth >= 1) {
          let days = (interestMonth * 30) + interestDate;
          let dayInterest = ((amount / 100) * interestRate) / 30;
          overallInterest += days * dayInterest;
          amount += days * dayInterest;
        }
      }
    }
  
    const duration = `${interestYear} years, ${interestMonth} months, ${interestDate} days`;
    return { 
      interest: overallInterest, 
      totalAmount: amount, 
      duration: duration 
    };
  }