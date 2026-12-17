# Loan EMI Calculator

A clean, responsive Loan EMI calculator built with React and Tailwind CSS.

## Features

- Inputs for **loan amount**, **annual interest rate**, and **tenure** (toggle between years and months with automatic value conversion).
- Inline input validation for empty, negative, zero, non-numeric, and out-of-range values.
- Explicit handling for the `0%` interest rate edge case (avoids division by zero).
- Instant calculation of **monthly EMI**, **total interest payable**, and **total amount payable**, formatted in INR (`en-IN`).
- Visual Principal vs. Interest ratio bar.

## Formula

$$\text{EMI} = P \times r \times \frac{(1 + r)^n}{(1 + r)^n - 1}$$

- `P` = Principal loan amount
- `r` = Monthly interest rate (`annualRate / 12 / 100`)
- `n` = Total number of monthly installments

For a `0%` interest rate, `EMI = P / n` and `total interest = 0`.

## Running Locally

```bash
npm install
npm run dev
```
