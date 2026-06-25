document.getElementById("myForm").addEventListener("submit", function(e) {
    e.preventDefault();

    alert("Form submitted successfully!");

    this.reset();
});