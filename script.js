const questions = [
  "Body Frame","Skin Type","Hair","Eyes","Appetite","Digestion",
  "Sleep","Body Temperature","Speech","Walking Style","Mind Nature",
  "Memory","Emotional Tendency","Stress Response","Energy Level",
  "Body Movement","Voice","Overall Nature"
];

const form = document.getElementById("prakrutiForm");
const questionsDiv = document.getElementById("questions");

questions.forEach((q, idx) => {
  const div = document.createElement("div");
  div.classList.add("question");
  div.innerHTML = `<p>${idx+1}. ${q}</p>
    <label><input type="radio" name="q${idx}" value="Vata" required> Vata</label><br>
    <label><input type="radio" name="q${idx}" value="Pitta" required> Pitta</label><br>
    <label><input type="radio" name="q${idx}" value="Kapha" required> Kapha</label>`;
  questionsDiv.appendChild(div);
});

form.addEventListener("submit", async function(e) {
  e.preventDefault();
  let vata=0, pitta=0, kapha=0;
  let answers = {};
  questions.forEach((_, idx)=>{
    const val = document.querySelector(`input[name="q${idx}"]:checked`).value;
    answers["q"+idx] = val;
    if(val==="Vata") vata++;
    if(val==="Pitta") pitta++;
    if(val==="Kapha") kapha++;
  });

  let dominant="";
  if(vata>pitta && vata>kapha) dominant="Vata";
  else if(pitta>vata && pitta>kapha) dominant="Pitta";
  else if(kapha>vata && kapha>pitta) dominant="Kapha";
  else if(vata===pitta && vata>kapha) dominant="Vata-Pitta";
  else if(pitta===kapha && pitta>vata) dominant="Pitta-Kapha";
  else if(vata===kapha && vata>pitta) dominant="Vata-Kapha";
  else dominant="Tridoshic";

  answers.Vata = vata;
  answers.Pitta = pitta;
  answers.Kapha = kapha;
  answers.dominant = dominant;

  // Send data to Google Sheet
  const sheetUrl = "<YOUR_WEB_APP_URL>"; // <-- Replace with your Apps Script URL
  try {
    const res = await fetch(sheetUrl, {
      method: "POST",
      body: JSON.stringify(answers),
      headers: { "Content-Type": "application/json" }
    });
    const result = await res.json();
    alert("Response submitted successfully!");
  } catch(err){
    alert("Error submitting response: "+err);
  }

  // Show result
  const resultDiv = document.getElementById("result");
  resultDiv.classList.remove("hidden");
  resultDiv.classList.add("result-box");
  resultDiv.innerHTML = `Vata: ${vata}, Pitta: ${pitta}, Kapha: ${kapha}<br><strong>Dominant: ${dominant}</strong>`;
});