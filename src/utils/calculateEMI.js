export const calculateEMI = (principal, annualRate, numberOfMonths) => {
  const monthlyRate = annualRate / 12 / 100;

  let emi;

  // Handle zero interest rate separately
  if (monthlyRate === 0) {
    emi = principal / numberOfMonths;
  } else {
    const power = Math.pow(1 + monthlyRate, numberOfMonths);

    emi = (principal * monthlyRate * power) / (power - 1);
  }

  const totalPayment = emi * numberOfMonths;
  const totalInterest = totalPayment - principal;

  return {
    emi,
    totalPayment,
    totalInterest,
  };
};
