(function(){
  const form = document.getElementById('loginForm');
  const msg = document.getElementById('msg');

  form.addEventListener('submit', function(e){
    e.preventDefault();
    const password = document.getElementById('pwd').value;

    // In a real application, you would send the password to a server for verification.
    // For this example, we'll simulate a server check.
    if(password === "cynthia"){
      sessionStorage.setItem('auth', '1');
      location.href = 'message.html';
    } else {
      msg.textContent = 'Incorrect password — try again.';
    }
  });
})();
