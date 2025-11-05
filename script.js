// Calculator functionality
document.getElementById('calculator-form').addEventListener('submit', function(e) {
    e.preventDefault();

    // Get input values
    const age = parseInt(document.getElementById('age').value);
    const salary = parseFloat(document.getElementById('salary').value);
    const yearsOfService = parseInt(document.getElementById('years-of-service').value);

    // Validate inputs
    if (!validateInputs(age, salary, yearsOfService)) {
        return;
    }

    // Calculate incentive
    const result = calculateIncentive(age, salary, yearsOfService);

    // Display results
    displayResults(result);
});

function validateInputs(age, salary, yearsOfService) {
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

    return true;
}

function calculateIncentive(age, salary, yearsOfService) {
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
        firstPeriodIncentive = (salary * firstPeriodYears) / 26; // 26 = 52 weeks / 2

        // Calculate additional years if any (1 week per year after 20 years)
        if (yearsOfService > 20) {
            additionalYears = yearsOfService - 20;
            additionalIncentive = (salary * additionalYears) / 52; // 52 weeks in a year
        }
    } else if (age >= 60 && age <= 63) {
        // Voluntary Exit Programme (VEP)
        programmeType = 'Voluntary Exit Programme (VEP) - Ages 60-63';
        firstPeriodWeeks = 2; // 2 weeks per year
        firstPeriodYears = Math.min(yearsOfService, 10); // First 10 years

        // Calculate first period (2 weeks per year for first 10 years)
        firstPeriodIncentive = (salary * firstPeriodYears) / 26; // 26 = 52 weeks / 2

        // Calculate additional years if any (1 week per year after 10 years)
        if (yearsOfService > 10) {
            additionalYears = yearsOfService - 10;
            additionalIncentive = (salary * additionalYears) / 52; // 52 weeks in a year
        }
    }

    const totalIncentive = firstPeriodIncentive + additionalIncentive;

    return {
        programmeType,
        firstPeriodIncentive,
        additionalIncentive,
        totalIncentive,
        firstPeriodYears,
        additionalYears
    };
}

function displayResults(result) {
    // Show results section
    const resultsDiv = document.getElementById('results');
    resultsDiv.classList.remove('hidden');

    // Update programme type
    document.getElementById('programme-type').textContent = result.programmeType;

    // Update first period
    const firstPeriodText = `${formatCurrency(result.firstPeriodIncentive)} (${result.firstPeriodYears} years)`;
    document.getElementById('first-period').textContent = firstPeriodText;

    // Update additional years
    const additionalText = result.additionalYears > 0
        ? `${formatCurrency(result.additionalIncentive)} (${result.additionalYears} years)`
        : 'Not applicable';
    document.getElementById('additional-years').textContent = additionalText;

    // Update total
    document.getElementById('total-incentive').textContent = formatCurrency(result.totalIncentive);

    // Scroll to results
    resultsDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function formatCurrency(amount) {
    return 'R ' + amount.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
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
