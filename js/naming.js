/*
  Übung "Benennen": Das Kind sagt selbst, was auf dem Bild ist.
  Optional nimmt die App die Antwort auf und spielt sie vor. Die Lehrkraft
  bewertet: richtig / teilweise / noch nicht. Die Aufnahmen werden nicht gespeichert.
*/

const namingGame = document.getElementById("namingGame");
const namingImage = document.getElementById("namingImage");
const namingRecordButton = document.getElementById("namingRecordButton");
const namingPlayButton = document.getElementById("namingPlayButton");
const namingSolutionButton = document.getElementById("namingSolutionButton");
const namingRepeatButton = document.getElementById("namingRepeatButton");
const namingRating = document.getElementById("namingRating");

let namingRecorder = null;
let namingRecording = null;
let namingRated = false;

const namingExercise = {
  container: namingGame,

  restart(set, words) {
    startNamingGame(set, words);
  },

  start() {
    namingRecordButton.classList.toggle("hidden", !canRecordAudio());
  },

  showItem(item) {
    namingRated = false;
    namingRecording = null;
    namingPlayButton.classList.add("hidden");
    namingRecordButton.innerHTML = ICON_MIKRO + " Aufnehmen";
    namingRecordButton.classList.remove("recording");
    namingRating.querySelectorAll("button").forEach(button => { button.disabled = false; });

    namingImage.innerHTML = "";
    const img = document.createElement("img");
    img.src = item.url;
    img.alt = "";
    namingImage.appendChild(img);

    instruction.textContent = buildNamingQuestion(item);
    setTimeout(() => this.repeat(), 400);
  },

  repeat() {
    if (session.current) speak(buildNamingQuestion(session.current));
  },

  // Am Ende der Runde Bild und Knopfreihe ausblenden, sonst verdecken sie das Ergebnis
  finish() {
    stopNamingRecording(true);
    namingGame.classList.add("hidden");
  },

  stop() {
    stopNamingRecording(true);
    namingImage.innerHTML = "";
    namingRecording = null;
  }
};

namingRecordButton.addEventListener("click", toggleNamingRecording);
namingRepeatButton.addEventListener("click", () => namingExercise.repeat());
// Auch ein Tipp auf das Bild wiederholt die Frage (nicht während der Aufnahme)
namingImage.addEventListener("click", () => {
  if (!namingRecorder) namingExercise.repeat();
});
namingPlayButton.addEventListener("click", () => {
  if (namingRecording) playRecording(namingRecording);
});
namingSolutionButton.addEventListener("click", () => {
  const item = session.current;
  if (!item) return;

  showAnswerWord(item);
  speak(buildModelSentence(item));
});

namingRating.addEventListener("click", event => {
  const button = event.target.closest("button[data-rating]");
  if (!button || namingRated || !session.current) return;

  namingRated = true;
  namingRating.querySelectorAll("button").forEach(other => { other.disabled = true; });
  stopNamingRecording(true);

  const rating = button.dataset.rating;
  const item = session.current;

  recordItemResult(rating === "richtig" ? true : rating === "teilweise" ? "teilweise" : false);

  // Zum Abschluss das Wort noch einmal als Modell
  showAnswerWord(item);

  if (rating === "richtig") {
    const praise = pickPraise();
    instruction.textContent = praise.text;
    createCelebration(namingImage, praise.animation, settings.calm);
    speak(praise.text + " " + buildModelSentence(item), nextItem);
  } else {
    instruction.textContent = getDisplayName(item);
    speak(buildModelSentence(item), nextItem);
  }
});

function startNamingGame(set, words) {
  return startSession(namingExercise, set, words, { statPrefix: "benennen", words: words.filter(word => word.form) });
}

async function toggleNamingRecording() {
  if (namingRecorder) {
    await stopNamingRecording(false);
    return;
  }

  stopSpeaking();

  try {
    namingRecorder = await startRecording();
    namingRecordButton.innerHTML = ICON_STOPP + " Stopp";
    namingRecordButton.classList.add("recording");
  } catch (error) {
    instruction.textContent = "Das Mikrofon konnte nicht gestartet werden.";
  }
}

async function stopNamingRecording(discard) {
  if (!namingRecorder) return;

  const recorder = namingRecorder;
  namingRecorder = null;

  namingRecordButton.innerHTML = ICON_MIKRO + " Neu aufnehmen";
  namingRecordButton.classList.remove("recording");

  const blob = await recorder.stop();

  if (!discard && blob.size > 0) {
    namingRecording = blob;
    namingPlayButton.classList.remove("hidden");
    playRecording(blob);
  }
}
