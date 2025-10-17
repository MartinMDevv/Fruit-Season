document.addEventListener("DOMContentLoaded", function () {

  // LÓGICA PARA EL FORMULARIO DE LOGIN 
  const loginForm = document.getElementById("login-form");
  if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const usernameInput = document.getElementById("username").value;
      const passwordInput = document.getElementById("password").value;
      if (usernameInput.trim() !== "" && passwordInput.trim() !== "") {
        // Guardar usuario
        localStorage.setItem('loggedInUser', usernameInput.trim());
        showAlert("¡Inicio de sesión exitoso! Redirigiendo...", "success", "login-form");
        setTimeout(() => { window.location.href = "index.html"; }, 1500);
      } else {
        showAlert("Por favor, ingresa tu usuario y contraseña.", "danger", "login-form");
      }
    });
  }

  //  LÓGICA PARA EL FORMULARIO DE REGISTRO
  const registerForm = document.getElementById("register-form");
  if (registerForm) {
    registerForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const usernameInput = document.getElementById("username").value;
      const emailInput = document.getElementById("email").value;
      const passwordInput = document.getElementById("password").value;
      if (usernameInput.trim() !== "" && emailInput.trim() !== "" && passwordInput.trim() !== "") {
        localStorage.setItem('loggedInUser', usernameInput.trim());
        showAlert("¡Registro exitoso! Redirigiendo...", "success", "register-form");
        setTimeout(() => { window.location.href = "index.html"; }, 1500);
      } else {
        showAlert("Por favor, completa todos los campos.", "danger", "register-form");
      }
    });
  }

  // LÓGICA PARA EL FORMULARIO DE PAGO
  const paymentForm = document.getElementById("payment-form");
  if (paymentForm) {
    paymentForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const cardName = document.getElementById("cardName").value;
      const cardNumber = document.getElementById("cardNumber").value;

      if (cardName.trim() !== "" && cardNumber.trim() !== "") {
        const alertPlaceholder = document.getElementById('alert-placeholder');
        const paymentCard = document.getElementById('payment-card');
        const successMessage = `
          <div class="alert alert-success">
            <h4 class="alert-heading">¡Todo fue correcto!</h4>
            <p>Muchas gracias por tu compra. Tu pedido ya está siendo procesado.</p>
            <hr>
            <a href="index.html" class="btn btn-outline-success mb-0">Volver al Inicio</a>
          </div>
        `;
        if (alertPlaceholder) alertPlaceholder.innerHTML = successMessage;
        if (paymentCard) paymentCard.style.display = 'none'; // Oculta la tarjeta de pago
      } else {
        showAlert("Por favor, completa todos los datos de pago.", "danger", "payment-form");
      }
    });
  }

  //  LÓGICA PARA MOSTRAR DETALLES DEL PLAN EN LA PÁGINA DE PAGO 
  const planDetailsContainer = document.getElementById('plan-details');
  if (planDetailsContainer) {
    const planes = {
      basico: { nombre: "Plan Básico", precio: "$12.990/mes", items: ["Caja pequeña (1-2 personas)", "3-4 variedades de frutas", "4 kg aprox."] },
      familiar: { nombre: "Plan Familiar", precio: "$19.990/mes", items: ["Caja mediana (3-4 personas)", "6-7 variedades de frutas", "8 kg aprox."] },
      premium: { nombre: "Plan Premium", precio: "$28.990/mes", items: ["Caja grande (+4 personas)", "10-12 variedades premium", "12 kg aprox."] }
    };
    const urlParams = new URLSearchParams(window.location.search);
    const planSeleccionado = urlParams.get('plan');
    const detalles = planes[planSeleccionado];

    if (detalles) {
      let itemsHTML = detalles.items.map(item => `<li>${item}</li>`).join('');
      planDetailsContainer.innerHTML = `<h3 class="text-success">${detalles.nombre}</h3><ul class="list-unstyled">${itemsHTML}</ul><h4 class="text-end">${detalles.precio}</h4>`;
    } else {
      planDetailsContainer.innerHTML = '<p class="text-danger">No se ha seleccionado un plan válido.</p>';
    }
  }

  // FUNCIÓN GENERAL PARA MOSTRAR ALERTAS 
  function showAlert(message, type, formId) {
    const alertPlaceholder = document.getElementById('alert-placeholder');
    if (alertPlaceholder) {
      wrapper = document.createElement('div');
      wrapper.innerHTML = `<div class="alert alert-${type} alert-dismissible fade show" role="alert">${message}<button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button></div>`;
      alertPlaceholder.innerHTML = '';
      alertPlaceholder.append(wrapper);
    }
  }

  //  LÓGICA DE BARRA DE NAVEGACIÓN DINÁMICA 
  const userNav = document.getElementById('user-nav');
  if (userNav) {
    const loggedInUser = localStorage.getItem('loggedInUser');
    if (loggedInUser) {
      userNav.innerHTML = `<li class="nav-item"><a class="nav-link text-white" href="#">Bienvenido, ${loggedInUser}</a></li><li class="nav-item"><button id="logout-btn" class="btn btn-warning btn-sm rounded-pill px-3">Cerrar Sesión</button></li>`;
    } else {
      userNav.innerHTML = `<li class="nav-item ms-lg-3"><a href="login.html" class="btn btn-light btn-sm rounded-pill px-3">Login</a></li>`;
    }
  }

  //  LÓGICA PARA CERRAR SESIÓN
  document.body.addEventListener('click', function (e) {
    if (e.target.id === 'logout-btn') {
      localStorage.removeItem('loggedInUser');
      window.location.href = 'index.html';
    }
  });


});

