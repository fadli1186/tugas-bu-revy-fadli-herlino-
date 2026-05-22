let totalTabungan = 0;
let targetTabungan = 0;

function showScreen(id){
  document.querySelectorAll(".screen").forEach(screen=>{
    screen.classList.remove("active");
  });

  document.getElementById(id).classList.add("active");
}

function saveData(){
  const nama = document.getElementById("nama").value;
  targetTabungan = parseInt(document.getElementById("target").value);

  document.getElementById("showTarget").innerText =
    "RP " + targetTabungan.toLocaleString();

  document.getElementById("target2").innerText =
    "RP " + targetTabungan.toLocaleString();

  document.getElementById("target3").innerText =
    "RP " + targetTabungan.toLocaleString();

  showScreen("dashboard");
}

function tambahSaldo(){
  let saldo = parseInt(document.getElementById("saldo").value);

  if(!saldo){
    alert("Masukkan nominal");
    return;
  }

  totalTabungan += saldo;

  document.getElementById("terkumpul").innerText =
    "RP " + totalTabungan.toLocaleString();

  document.getElementById("kekurangan").innerText =
    "RP " + (targetTabungan - totalTabungan).toLocaleString();

  showScreen("summary");
}