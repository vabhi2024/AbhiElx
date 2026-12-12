// 1. Hire Me Popup Open & Close
function openPopup() {
  document.getElementById("popup").style.display = "flex";
}

function closePopup() {
  document.getElementById("popup").style.display = "none";
}

// 2. Thank You / Success Popup Close
function closeSuccessPopup() {
  document.getElementById("successPopup").style.display = "none";
}

// 3. Web3Forms Submit Logic
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("contactForm");
  const submitBtn = document.getElementById("submitBtn");
  const successPopup = document.getElementById("successPopup");
  const formPopup = document.getElementById("popup");

  const ACCESS_KEY = "fdff9149-19fc-4bf3-8a40-f83b405de0d0";

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      const originalBtnText = submitBtn.innerText;
      submitBtn.innerText = "Sending...";
      submitBtn.disabled = true;

      const formData = new FormData(form);
      const object = Object.fromEntries(formData);
      object.access_key = ACCESS_KEY;

      fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
        },
        body: JSON.stringify(object),
      })
        .then(async (response) => {
          const jsonResponse = await response.json();
          if (response.status === 200) {
            form.reset();
            successPopup.style.display = "flex";
          } else {
            alert(jsonResponse.message || "Something went wrong!");
          }
        })
        .catch((error) => {
          console.error("Error:", error);
          alert("Form submit karne me error aaya!");
        })
        .finally(() => {
          submitBtn.innerText = originalBtnText;
          submitBtn.disabled = false;
        });
    });
  }

  // 4. Close Popup
  if (formPopup) {
    formPopup.addEventListener("click", function (e) {
      if (e.target === formPopup) closePopup();
    });
  }

  if (successPopup) {
    successPopup.addEventListener("click", function (e) {
      if (e.target === successPopup) closeSuccessPopup();
    });
  }
});
