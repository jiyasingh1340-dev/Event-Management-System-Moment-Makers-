function changeText() {
  document.getElementById("mainText").innerText ="Your Events, Your Experience ";
}

function book(eventName) {
  document.getElementById("msg").innerText ="Booked Successfully For " + eventName + " 🎟️";

}
function subscribe() {
  let email = document.getElementById("email").value;
  if (email === "") {
    document.getElementById("subMsg").innerText ="Enter Email ";
  }
  else {
    document.getElementById("subMsg").innerText ="Login Successful ✅";
  }
}