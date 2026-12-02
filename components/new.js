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
        let x = document.forms["myForm"]["fname"].value;
        if (x === "") {
                alert("Name must be filled out");
                return;
        }

        console.log(x);
}

