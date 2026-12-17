# Loan EMI Calculator

A simple and responsive Loan EMI Calculator built using React, JavaScript, and Tailwind CSS.

## Features

- Enter loan amount.
- Enter annual interest rate.
- Enter loan tenure in years.
- Calculate monthly EMI.
- Calculate total interest payable.
- Calculate total payment.
- Input validation.
- Reset loan details.
- Responsive design.

## Tech Stack

- React.js
- JavaScript
- Tailwind CSS
- Vite

## Installation

1. Clone the repository:

   git clone YOUR_GITHUB_REPOSITORY_URL

2. Navigate to the project:

   cd emi-calculator

3. Install dependencies:

   npm install

4. Start the development server:

   npm run dev

## EMI Formula

EMI = P × R × (1 + R)^N / ((1 + R)^N - 1)

Where:

- P = Principal loan amount
- R = Monthly interest rate
- N = Total number of monthly installments

The calculator also handles zero-interest loans separately.
