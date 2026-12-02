function darkMode() {
        var element = document.body;
        element.className = "dark-mode"; // applies CSS class "dark-mode" to body
}

function lightMode() {
        var element = document.body;
        element.className = "light-mode"; // applies CSS class "light-mode" to body
}

function validateForm() {
        event.preventDefault();   // Stop page reload
        let fname = document.getElementById("fname").value;
        let lname = document.getElementById("lname").value;
        let email = document.getElementById("email").value;

        if (fname == "" || email == "" || lname == "") {
	        alert("Name and email are required");
	}

        else {
                let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(email)) {
                        alert("Please enter a valid email address");
                }
        }


        console.log(x);
}

