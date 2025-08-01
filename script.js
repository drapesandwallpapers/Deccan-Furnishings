document.addEventListener("DOMContentLoaded",function(){
    constnameinput=Document.queryselector('input[name="name"]');
    nameinput.addEventListener("input",function(){
        this.value.replace(/[^A-Za-z\s]/g,"")
    })
})
function handleSubmit(event) {
  event.preventDefault();

  const form = event.target;
  const formData = {
    name: form.name.value,
    number: form.number.value,
    email: form.email.value,
    message: form.message.value,
  };

  console.log("Form submitted:", formData);

  alert("Thank you! Your message has been sent.");

  form.reset();
}