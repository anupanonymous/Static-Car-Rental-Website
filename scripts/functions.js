// Back to top button
const backToTopButton = document.createElement('button');
backToTopButton.innerHTML = '<i class="fa fa-arrow-up"></i>';
backToTopButton.style.position = 'fixed'; 
backToTopButton.style.bottom = '20px';
backToTopButton.style.right = '20px';
backToTopButton.style.zIndex = '999';
backToTopButton.style.border = 'none';
backToTopButton.style.outline = 'none';
backToTopButton.style.backgroundColor = 'black';
backToTopButton.style.color = '#fff';
backToTopButton.style.cursor = 'pointer';
backToTopButton.style.padding = '15px';
backToTopButton.style.borderRadius = '10px';
document.body.appendChild(backToTopButton);

backToTopButton.addEventListener('click', () => {
  document.body.scrollTop = 0;
  document.documentElement.scrollTop = 0; 
});

// For the search function
document.addEventListener('DOMContentLoaded', function () {
    const searchInput = document.getElementById('search-input');
  
    searchInput.addEventListener('keyup', function (event) {
      if (event.key === 'Enter') {
        const searchTerm = searchInput.value.toLowerCase();
        if (searchTerm) {
          switch (searchTerm) {
            case 'audi r8':
              window.location.href = '/Audi R8.html'; 
              break;
            case 'porsche 911 gt':
                window.location.href ='/Porsche 911 GT.html';
                break;
            case 'rolls royce cullinan':
                window.location.href ='/RR 2023 Edition.html';
                break;
            case 'audi a5':
                window.location.href ='/Audi A5.html';
                break;
            case 'audi rs q5':
                window.location.href ='/Audi RS Q5.html';
                break;
            case 'bmw':
                window.location.href ='/BMW.html';
                break;
            case 'lambo urus':
                window.location.href ='/Lamborghini.html';
                break;
            case 'mercedes cla coupe':
                window.location.href ='/Mercedes CLA.html';
                break;
            case 'mercedes amg':
                window.location.href ='/Mercedes.html';
                break;
            case 'range rover vogue':
                window.location.href='/Range Rover Rent.html';
                break;
            case 'rolls royce dawn':
                window.location.href ='/Rolls Royce Dawn Rent Page.htm';
                break;
            case 'bentley':
                window.location.href='/Bentley.html';
                break;
                    
            default:
                window.location.href = '/Rent a Car.htm';
                break;
          }
        }
      }
    });
  });
// For form validation for Signup Page

          document.addEventListener('DOMContentLoaded', function () {
            const forgotPasswordLink = document.querySelector('#forgot-password-link');
            const modal = document.querySelector('.modal');
            const closeModalButton = document.querySelector('.close-modal-btn');
            const emailForm = document.querySelector('#email-form');
            const successMessage = document.querySelector('.success-message');

            forgotPasswordLink.addEventListener('click', function () {
                modal.style.display = 'block'; 
            });

            closeModalButton.addEventListener('click', function () {
                modal.style.display = 'none'; 
                emailForm.reset(); 
                successMessage.style.display = 'none'; 
            });

            emailForm.addEventListener('submit', function (event) {
                event.preventDefault(); 

                
                const emailInput = emailForm.querySelector('#reset_email');
                const email = emailInput.value;
                const validEmailDomains = ['@gmail.com', '@icloud.com'];

                if (validEmailDomains.some(domain => email.endsWith(domain))) {
                    setTimeout(function () {
                        emailForm.style.display = 'none'; 
                        successMessage.style.display = 'block'; 
                    }, 1000); 
                } else {
            
                    const errorDiv = document.createElement('div');
                    errorDiv.className = 'error-message';
                    errorDiv.textContent = 'Invalid email format. Please use a valid domain like @gmail.com or @icloud.com.';
                    emailForm.appendChild(errorDiv);
                }
            });
        });

            document.addEventListener('DOMContentLoaded', function () {
            const createPasswordField = document.querySelector('#create_password');
            const confirmPasswordField = document.querySelector('#confirm_password');
            const passwordMismatchMessage = document.querySelector('.password-mismatch');
            const signupForm = document.querySelector('.signup-form');
            const popup = document.querySelector('.popup');
            const closePopupButton = document.querySelector('.close-popup-btn');

            confirmPasswordField.addEventListener('input', function () {
                if (confirmPasswordField.value !== createPasswordField.value) {
                    signupForm.querySelector('#signup-btn').disabled = true;
                    passwordMismatchMessage.style.display = 'block';
                } else {
                    signupForm.querySelector('#signup-btn').disabled = false;
                    passwordMismatchMessage.style.display = 'none';
                }
            });

            signupForm.addEventListener('submit', function (event) {
                event.preventDefault(); 
                if (confirmPasswordField.value !== createPasswordField.value) {
                    return;
                }

                popup.style.display = 'block'; 
            });

            closePopupButton.addEventListener('click', function () {
                popup.style.display = 'none'; 
                signupForm.submit();
            });
        });

// fOR Notification
document.addEventListener("DOMContentLoaded", function () {
    const availabilityMessage = document.getElementById("availability-message");
    const closeBtn = document.getElementById("close-message-btn");

    if (availabilityMessage && closeBtn) {
        closeBtn.addEventListener("click", function () {
            availabilityMessage.style.display = "none";
        });

        availabilityMessage.style.display = "block";
    }
});

// fOR Notification ends

// Validating the dates before taking the bookings
    document.addEventListener("DOMContentLoaded", function () {
    const fromDateInput = document.getElementById("pickup-date");
    const toDateInput = document.getElementById("return-date");
    const bookNowBtn = document.getElementById("book-now-btn");

    // i am disabling this button initially.
    bookNowBtn.disabled = true;

    // Function to validate the dates
    function validateDates() {
        const fromDate = new Date(fromDateInput.value);
        const toDate = new Date(toDateInput.value);

        if (fromDate < toDate) {
            bookNowBtn.disabled = false;
        } else {
            bookNowBtn.disabled = true;
        }
    }

    fromDateInput.addEventListener("change", validateDates);
    toDateInput.addEventListener("change", validateDates);
});

// End for the Validating the dates before taking the bookings
function handleBooking() {
    const fromDateInput = document.getElementById("pickup-date");
    const toDateInput = document.getElementById("return-date");
    const pickupLocationInput = document.getElementById("pickup-location");

    const fromDate = new Date(fromDateInput.value);
    const toDate = new Date(toDateInput.value);
    const pickupLocation = pickupLocationInput.value.trim();

    const allowedCities = ["London", "Birmingham", "Liverpool", "Belfast", "Manchester"];

    if (fromDate < toDate && allowedCities.includes(pickupLocation)) {
       
        window.location.href = "/mainform.htm"; 
    } else {
        let errorMessage = "Please fix the following issues before booking:\n";

        if (fromDate >= toDate) {
            errorMessage += "- Select a valid date range.\n";
        }

        if (!allowedCities.includes(pickupLocation)) {
            errorMessage += "- Choose a Proper dates and pickup location from the allowed cities.Allowed Cities are :London , Birmingham, Liverpool, Belfast and Manchester.\n";
        }

        showCustomAlert(errorMessage);
    }
}

// End of the letting user to go to payment page only after entering valid dates

// I am making a separate function that shows alert message in my style
function showCustomAlert(message) {
    const customAlert = document.getElementById("custom-alert");
    const alertMessage = document.getElementById("alert-message");
    const alertClose = document.getElementById("alert-close");

    alertMessage.textContent = message;
    customAlert.style.display = "flex";

    alertClose.addEventListener("click", function () {
        customAlert.style.display = "none";
    });
}
// End of my custom function

// Validating form for the mainform.html
document.addEventListener("DOMContentLoaded", function () {
    const proceedButton = document.querySelector(".btn-chk-sp a");
    const requiredFields = document.querySelectorAll(".left-form-div input[required], .right-form-div input[required]");

    proceedButton.addEventListener("click", function (event) {
        for (const field of requiredFields) {
            if (!field.value.trim()) {
                event.preventDefault(); 
                showCustomAlert("Please fill up all the details before you proceed for payment.");
                return;
            }
        }
    });
});

// Validating the payment page
document.addEventListener("DOMContentLoaded", function () {
    const cardholdersNameInput = document.getElementById("cardholders-name");
    const cardNumberInput = document.getElementById("card-number");
    const expiryInput = document.getElementById("expiry");
    const cvcInput = document.getElementById("cvc");
    const submitButton = document.getElementById("submit-btn");

    submitButton.addEventListener("click", function () {
        const cardholdersName = cardholdersNameInput.value;
        const cardNumber = cardNumberInput.value.replace(/\s+/g, "");
        const expiry = expiryInput.value;
        const cvc = cvcInput.value;

        if (!cardholdersName || !cardNumber || !expiry || !cvc) {
            showAlert("Please fill in all payment details.", "error");
        } else if (!validateCardNumber(cardNumber)) {
            showAlert("Please enter a valid 16-digit card number.", "error");
        } else if (!validateExpiry(expiry)) {
            showAlert("Please enter a valid expiry date (at least 6 months in the future).", "error");
        } else if (!validateCVC(cvc)) {
            showAlert("Please enter a valid 3-digit CVC.", "error");
        } else {
            showAlert("Payment successful! We have received your payment.", "success");
        }
    });
});

function showAlert(message, type) {
    const alertContainer = document.createElement("div");
    alertContainer.classList.add("custom-alert-container");

    const alertBox = document.createElement("div");
    alertBox.classList.add("custom-alert-box", type);
    alertBox.innerText = message;

    alertContainer.appendChild(alertBox);
    document.body.appendChild(alertContainer);

    setTimeout(function () {
        alertContainer.remove();
    }, 3000);
}

function validateCardNumber(cardNumber) {
    return /^\d{16}$/.test(cardNumber);
}

function validateExpiry(expiry) {
    const currentDate = new Date();
    const enteredDate = new Date(expiry);
    const sixMonthsFromNow = new Date(currentDate.setMonth(currentDate.getMonth() + 6));
    return enteredDate instanceof Date && !isNaN(enteredDate) && enteredDate >= sixMonthsFromNow;
}

function validateCVC(cvc) {
    return /^\d{3}$/.test(cvc);
}
