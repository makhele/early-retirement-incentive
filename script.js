// Calculator functionality
document.getElementById('calculator-form').addEventListener('submit', function(e) {
    e.preventDefault();

    // Get input values
    const age = parseInt(document.getElementById('age').value);
    const salary = parseFloat(document.getElementById('salary').value);
    const pensionablePercentage = parseFloat(document.getElementById('pensionable-percentage').value);
    const yearsOfService = parseInt(document.getElementById('years-of-service').value);

    // Validate inputs
    if (!validateInputs(age, salary, yearsOfService, pensionablePercentage)) {
        return;
    }

    // Calculate pensionable salary
    const pensionableSalary = salary * (pensionablePercentage / 100);

    // Calculate incentive
    const result = calculateIncentive(age, pensionableSalary, yearsOfService, salary, pensionablePercentage);

    // Display results
    displayResults(result);
});

function validateInputs(age, salary, yearsOfService, pensionablePercentage) {
    if (age < 55 || age > 63) {
        alert('Age must be between 55 and 63 years.');
        return false;
    }

    if (yearsOfService < 10) {
        alert('You must have at least 10 years of pensionable service to qualify.');
        return false;
    }

    if (salary <= 0) {
        alert('Please enter a valid salary amount.');
        return false;
    }

    if (pensionablePercentage < 1 || pensionablePercentage > 100) {
        alert('Pensionable percentage must be between 1% and 100%.');
        return false;
    }

    return true;
}

function calculateIncentive(age, pensionableSalary, yearsOfService, totalSalary, pensionablePercentage) {
    let programmeType;
    let firstPeriodYears;
    let firstPeriodWeeks;
    let additionalYears = 0;
    let firstPeriodIncentive = 0;
    let additionalIncentive = 0;

    if (age >= 55 && age <= 59) {
        // Early Retirement Programme (ERP)
        programmeType = 'Early Retirement Programme (ERP) - Ages 55-59';
        firstPeriodWeeks = 2; // 2 weeks per year
        firstPeriodYears = Math.min(yearsOfService, 20); // First 20 years

        // Calculate first period (2 weeks per year for first 20 years)
        firstPeriodIncentive = (pensionableSalary * firstPeriodYears) / 26; // 26 = 52 weeks / 2

        // Calculate additional years if any (1 week per year after 20 years)
        if (yearsOfService > 20) {
            additionalYears = yearsOfService - 20;
            additionalIncentive = (pensionableSalary * additionalYears) / 52; // 52 weeks in a year
        }
    } else if (age >= 60 && age <= 63) {
        // Voluntary Exit Programme (VEP)
        programmeType = 'Voluntary Exit Programme (VEP) - Ages 60-63';
        firstPeriodWeeks = 2; // 2 weeks per year
        firstPeriodYears = Math.min(yearsOfService, 10); // First 10 years

        // Calculate first period (2 weeks per year for first 10 years)
        firstPeriodIncentive = (pensionableSalary * firstPeriodYears) / 26; // 26 = 52 weeks / 2

        // Calculate additional years if any (1 week per year after 10 years)
        if (yearsOfService > 10) {
            additionalYears = yearsOfService - 10;
            additionalIncentive = (pensionableSalary * additionalYears) / 52; // 52 weeks in a year
        }
    }

    const totalIncentive = firstPeriodIncentive + additionalIncentive;

    // Calculate tax on the incentive
    const taxAmount = calculateTax(totalIncentive);
    const netIncentive = totalIncentive - taxAmount;
    const effectiveTaxRate = (taxAmount / totalIncentive) * 100;

    return {
        programmeType,
        firstPeriodIncentive,
        additionalIncentive,
        totalIncentive,
        firstPeriodYears,
        additionalYears,
        pensionableSalary,
        totalSalary,
        pensionablePercentage,
        taxAmount,
        netIncentive,
        effectiveTaxRate
    };
}

function displayResults(result) {
    // Show results section
    const resultsDiv = document.getElementById('results');
    resultsDiv.classList.remove('hidden');

    // Update programme type
    document.getElementById('programme-type').textContent = result.programmeType;

    // Update salary breakdown
    const salaryBreakdownDiv = document.getElementById('salary-breakdown');
    if (result.pensionablePercentage === 100) {
        // Hide salary breakdown for 100% (basic salary)
        salaryBreakdownDiv.style.display = 'none';
    } else {
        // Show salary breakdown for SMS members
        salaryBreakdownDiv.style.display = 'flex';
        document.getElementById('salary-info').textContent =
            `${formatCurrency(result.totalSalary)} × ${result.pensionablePercentage}%`;
    }

    // Update pensionable salary
    document.getElementById('pensionable-salary').textContent = formatCurrency(result.pensionableSalary);

    // Update first period
    const firstPeriodText = `${formatCurrency(result.firstPeriodIncentive)} (${result.firstPeriodYears} years)`;
    document.getElementById('first-period').textContent = firstPeriodText;

    // Update additional years
    const additionalText = result.additionalYears > 0
        ? `${formatCurrency(result.additionalIncentive)} (${result.additionalYears} years)`
        : 'Not applicable';
    document.getElementById('additional-years').textContent = additionalText;

    // Update total (before tax)
    document.getElementById('total-incentive').textContent = formatCurrency(result.totalIncentive);

    // Update tax information
    document.getElementById('tax-amount').textContent =
        `${formatCurrency(result.taxAmount)} (${result.effectiveTaxRate.toFixed(1)}%)`;
    document.getElementById('net-incentive').textContent = formatCurrency(result.netIncentive);

    // Scroll to results
    resultsDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function formatCurrency(amount) {
    return 'R ' + amount.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

// Tax calculation based on SARS 2025/26 tax table
function calculateTax(taxableIncome) {
    let tax = 0;

    if (taxableIncome <= 237100) {
        tax = taxableIncome * 0.18;
    } else if (taxableIncome <= 370500) {
        tax = 42678 + (taxableIncome - 237100) * 0.26;
    } else if (taxableIncome <= 512800) {
        tax = 77362 + (taxableIncome - 370500) * 0.31;
    } else if (taxableIncome <= 673000) {
        tax = 121475 + (taxableIncome - 512800) * 0.36;
    } else if (taxableIncome <= 857900) {
        tax = 179147 + (taxableIncome - 673000) * 0.39;
    } else if (taxableIncome <= 1817000) {
        tax = 251258 + (taxableIncome - 857900) * 0.41;
    } else {
        tax = 644489 + (taxableIncome - 1817000) * 0.45;
    }

    return tax;
}

// Add input validation and formatting
document.getElementById('salary').addEventListener('input', function(e) {
    // Remove any non-numeric characters except decimal point
    let value = e.target.value.replace(/[^\d.]/g, '');

    // Ensure only one decimal point
    const parts = value.split('.');
    if (parts.length > 2) {
        value = parts[0] + '.' + parts.slice(1).join('');
    }

    e.target.value = value;
});

// Age validation
document.getElementById('age').addEventListener('blur', function(e) {
    const age = parseInt(e.target.value);
    if (age < 55 || age > 63) {
        alert('Age must be between 55 and 63 to qualify for this programme.');
        e.target.value = '';
    }
});

// Years of service validation
document.getElementById('years-of-service').addEventListener('blur', function(e) {
    const years = parseInt(e.target.value);
    if (years < 10) {
        alert('Minimum 10 years of pensionable service is required.');
        e.target.value = '';
    }
});
