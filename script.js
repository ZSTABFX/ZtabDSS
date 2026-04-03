const cmd = document.getElementById("cmd");
const output = document.getElementById("output");

cmd.addEventListener("keydown", function(e){
 if(e.key==="Enter"){
   let text = this.value;
   run(text);
   this.value="";
 }
});

function run(c){
 let res="";

 if(c==="help"){
  res="help, scan, sudo root, virus, clear";
 }
 else if(c==="scan"){
  res="Scanning system... OK";
 }
 else if(c==="sudo root"){
  res="ACCESS GRANTED 👁️";
 }
 else if(c==="virus"){
  res="☠️ VIRUS EXECUTADO (fake)";
  document.body.style.background="red";
 }
 else if(c==="clear"){
  output.innerHTML="";
  return;
 }
 else{
  res="Comando desconhecido";
 }

 output.innerHTML += "<div>> "+c+"</div><div>"+res+"</div>";
 output.scrollTop = output.scrollHeight;
}