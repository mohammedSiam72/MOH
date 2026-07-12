/* ==========================================
   Login Validation
========================================== */

function togglePasswordView() {
    const passwordField = document.getElementById('password');
    const icon = document.querySelector('.password-toggle');

    if (passwordField.type === 'password') {
        passwordField.type = 'text';
        icon.classList.replace('fa-eye', 'fa-eye-slash');
    } else {
        passwordField.type = 'password';
        icon.classList.replace('fa-eye-slash', 'fa-eye');
    }
}

function handleMockSubmit(event) {

    event.preventDefault();


    const idInput =
        document.getElementById("identity");


    const passwordInput =
        document.getElementById("password");


    const btn =
        document.getElementById("submit-btn-text");



    if (!idInput || !passwordInput) return;



    let isFormValid = true;


    clearAllErrors();



    /* Identity Validation */

    const idValue =
        idInput.value.trim();



    if (!idValue) {


        showError(
            idInput,
            "يرجى إدخال رقم الهوية"
        );


        isFormValid = false;


    } else if (!/^\d+$/.test(idValue)) {


        showError(
            idInput,
            "رقم الهوية يجب أن يحتوي على أرقام فقط"
        );


        isFormValid = false;


    } else if (idValue.length !== 9) {


        showError(
            idInput,
            `رقم الهوية ناقص (أدخلت ${idValue.length} من 9 أرقام)`
        );


        isFormValid = false;

    }



    /* Password Validation */

    const passwordValue =
        passwordInput.value;



    if (!passwordValue) {


        showError(
            passwordInput,
            "يرجى إدخال كلمة المرور"
        );


        isFormValid = false;


    } else if (/[\u0600-\u06FF]/.test(passwordValue)) {


        showError(passwordInput, 'كلمة المرور يجب أن تحتوي على أحرف إنجليزية أو أرقام أو رموز فقط');


        isFormValid = false;


    } else if (passwordValue.length < 6) {


        showError(
            passwordInput,
            "كلمة المرور ضعيفة جداً ولا تقل عن 6 خانات"
        );


        isFormValid = false;

    }




    if (!isFormValid) return;



    btn.innerHTML =
        '<i class="fa-solid fa-spinner fa-spin"></i> جاري تشفير بيانات الدخول...';



    setTimeout(() => {


        btn.innerHTML =
            '<i class="fa-solid fa-right-to-bracket"></i> <span>تسجيل دخول الموظفين</span>';


        showSuccessModal();


    }, 1400);

}





/* ==========================================
   Success Modal
========================================== */


function showSuccessModal() {


    document
        .getElementById("successModal")
        .classList.add("active");


}



function closeSuccessModal() {


    document
        .getElementById("successModal")
        .classList.remove("active");


}





/* ==========================================
   Show Errors
========================================== */


function showError(inputElement, message) {


    const fieldWrapper =
        inputElement.closest(".field-wrapper");


    const formGroup =
        inputElement.closest(".form-group");



    removeError(inputElement);



    if (fieldWrapper)

        fieldWrapper.classList.add("has-error");



    const errorDiv =
        document.createElement("div");



    errorDiv.className =
        "error-message-text";



    errorDiv.innerHTML =
        `<i class="fas fa-exclamation-circle"></i> ${message}`;



    if (formGroup)

        formGroup.appendChild(errorDiv);


}





/* ==========================================
   Remove Errors
========================================== */


function removeError(inputElement) {


    const fieldWrapper =
        inputElement.closest(".field-wrapper");


    const formGroup =
        inputElement.closest(".form-group");



    if (fieldWrapper)

        fieldWrapper.classList.remove("has-error");



    if (formGroup) {


        const existingError =
            formGroup.querySelector(".error-message-text");



        if (existingError)

            existingError.remove();


    }


}





/* ==========================================
   Clear All Errors
========================================== */


function clearAllErrors() {


    document
        .querySelectorAll(".field-wrapper")
        .forEach(el =>
            el.classList.remove("has-error")
        );



    document
        .querySelectorAll(".error-message-text")
        .forEach(el =>
            el.remove()
        );


}







/* ==========================================
   Live Validation
========================================== */

(() => {

    const idInput = document.getElementById("identity");
    const passwordInput = document.getElementById("password");
    const phoneInput = document.getElementById("phone");

    /* Identity */

    if (idInput) {

        idInput.addEventListener("input", function () {

            // Numbers only
            this.value = this.value.replace(/\D/g, "");

            removeError(this);

            if (this.value.length === 0) {

                showError(this, "يرجى إدخال رقم الهوية");

            } else if (this.value.length < 9) {

                showError(
                    this,
                    `رقم الهوية ناقص (أدخلت ${this.value.length} من 9 أرقام)`
                );

            } else if (this.value.length > 9) {

                showError(
                    this,
                    "رقم الهوية يجب أن يتكون من 9 أرقام فقط"
                );

            }

        });

    }



    /* Password */

    if (passwordInput) {

        passwordInput.addEventListener("input", function () {

            const passwordValue = this.value;

            removeError(this);

            if (passwordValue.length === 0) {

                showError(
                    this,
                    "يرجى إدخال كلمة المرور"
                );

            }

            else if (/[\u0600-\u06FF]/.test(passwordValue)) {

                showError(
                    this,
                    "كلمة المرور يجب أن تحتوي على أحرف إنجليزية أو أرقام أو رموز فقط"
                );

            }

            else if (passwordValue.length < 6) {

                showError(
                    this,
                    `كلمة المرور قصيرة (${passwordValue.length}/6)`
                );

            }

        });

    }

    /* Phone */

    if (phoneInput) {

        phoneInput.addEventListener("input", function () {

            this.value = this.value.replace(/\D/g, "");

            removeError(this);

            if (this.value.length === 0) {

                showError(this, "يرجى إدخال رقم الجوال");

            } else if (!this.value.startsWith("05")) {

                showError(this, "رقم الجوال يجب أن يبدأ بـ 05");

            } else if (this.value.length < 10) {

                showError(
                    this,
                    `رقم الجوال ناقص (أدخلت ${this.value.length} من 10 أرقام)`
                );

            } else if (this.value.length > 10) {

                showError(
                    this,
                    "رقم الجوال يجب أن يتكون من 10 أرقام فقط"
                );

            }

        });

    }

})();







/* ==========================================
   Forgot Password Validation
========================================== */


function resetPassword(event) {


    event.preventDefault();



    const identity =
        document.getElementById("identity");


    const phone =
        document.getElementById("phone");



    clearAllErrors();



    let valid = true;



    /* Identity */


    if (identity.value.trim() === "") {


        showError(
            identity,
            "يرجى إدخال رقم الهوية"
        );


        valid = false;


    } else if (!/^\d{9}$/.test(identity.value)) {


        showError(
            identity,
            "رقم الهوية يجب أن يكون 9 أرقام"
        );


        valid = false;

    }





    /* Phone */


    if (phone.value.trim() === "") {


        showError(
            phone,
            "يرجى إدخال رقم الجوال"
        );


        valid = false;


    } else if (!/^05\d{8}$/.test(phone.value)) {


        showError(
            phone,
            "رقم الجوال يجب أن يبدأ بـ 05 ويتكون من 10 أرقام"
        );


        valid = false;

    }





    if (!valid) return;




    /*
       PHP Backend:
       Check identity and phone
       in database
    */


    showSuccessModal();


}