// ============================================================
// Firestore Query Activity
// Make sure you have your Firebase project set up and have
// run: npm install firebase
// Replace the firebaseConfig values with your own project's
// config from the Firebase console.
// ============================================================

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  query,
  where,
  updateDoc,
  doc,
  arrayRemove,
  arrayUnion,
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// ── YOUR FIREBASE CONFIG ──────────────────────────────────────
const firebaseConfig = {
  apiKey: "AIzaSyCfPefNHwnOz5qoGqBJtPUB8dxAR9CbhO4",
  authDomain: "firestore-query-activity-4a954.firebaseapp.com",
  projectId: "firestore-query-activity-4a954",
  storageBucket: "firestore-query-activity-4a954.firebasestorage.app",
  messagingSenderId: "393037669032",
  appId: "1:393037669032:web:8b9fd8eab4917051e0d89d",
  measurementId: "G-XRHTME8EJC",
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// ============================================================
// TASK 1: Create and store 7 team objects into Firestore
// ============================================================

const teams = [
  {
    teamName: "Real Madrid",
    city: "Madrid",
    country: "Spain",
    topScorers: ["Ronaldo", "Benzema", "Hazard"],
    worldwideFansMillions: 798,
  },
  {
    teamName: "Barcelona",
    city: "Barcelona",
    country: "Spain",
    topScorers: ["Messi", "Suarez", "Puyol"],
    worldwideFansMillions: 738,
  },
  {
    teamName: "Manchester United",
    city: "Manchester",
    country: "England",
    topScorers: ["Cantona", "Rooney", "Ronaldo"],
    worldwideFansMillions: 755,
  },
  {
    teamName: "Manchester City",
    city: "Manchester",
    country: "England",
    topScorers: ["Sterling", "Aguero", "Haaland"],
    worldwideFansMillions: 537,
  },
  {
    teamName: "Brazil National Team",
    city: "Not applicable",
    country: "Brazil",
    topScorers: ["Ronaldinho", "Cafu", "Bebeto"],
    worldwideFansMillions: 950,
    isNationalTeam: true,
  },
  {
    teamName: "Argentina National Team",
    city: "Not applicable",
    country: "Argentina",
    topScorers: ["Messi", "Batistuta", "Maradona"],
    worldwideFansMillions: 888,
    isNationalTeam: true,
  },
  {
    teamName: "Atletico Madrid",
    city: "Madrid",
    country: "Spain",
    topScorers: ["Aragonés", "Griezmann", "Torez"],
    worldwideFansMillions: 400,
  },
];

// Call this function ONCE to populate Firestore.
// After running it successfully, comment it out so you
// don't add duplicate documents on every run.
async function addTeams() {
  const teamsRef = collection(db, "teams");
  for (const team of teams) {
    const docRef = await addDoc(teamsRef, team);
    console.log(`Added: ${team.teamName} with ID: ${docRef.id}`);
  }
  console.log("All teams added!");
}

// addTeams(); // <-- uncomment to run once, then comment back out

// ============================================================
// TASK 2: Queries
// Each query function fetches results and displays them on
// the page. Call whichever ones you need.
// ============================================================

// Helper: renders results to the browser page
function displayResults(title, docs) {
  const container = document.getElementById("output");
  const section = document.createElement("div");
  section.innerHTML = `<h2>${title}</h2>`;
  if (docs.length === 0) {
    section.innerHTML += `<p>No results found.</p>`;
  } else {
    docs.forEach((d) => {
      const p = document.createElement("p");
      p.textContent = JSON.stringify(d);
      section.appendChild(p);
    });
  }
  container.appendChild(section);
}

// Q1: All teams in Spain
async function query1() {
  const q = query(collection(db, "teams"), where("country", "==", "Spain"));
  const snapshot = await getDocs(q);
  const results = snapshot.docs.map((d) => d.data());
  console.log("Q1 - Teams in Spain:", results);
  displayResults("Q1: All teams in Spain", results);
}

// Q2: All teams in Madrid, Spain
async function query2() {
  const q = query(
    collection(db, "teams"),
    where("city", "==", "Madrid"),
    where("country", "==", "Spain"),
  );
  const snapshot = await getDocs(q);
  const results = snapshot.docs.map((d) => d.data());
  console.log("Q2 - Teams in Madrid, Spain:", results);
  displayResults("Q2: All teams in Madrid, Spain", results);
}

// Q3: All national teams (isNationalTeam == true)
// Note: only Brazil and Argentina have this field set.
// New national teams added later should also include isNationalTeam: true
async function query3() {
  const q = query(collection(db, "teams"), where("isNationalTeam", "==", true));
  const snapshot = await getDocs(q);
  const results = snapshot.docs.map((d) => d.data());
  console.log("Q3 - National teams:", results);
  displayResults("Q3: All national teams", results);
}

// Q4: All teams NOT in Spain
// Firestore doesn't have a direct != for country, so we fetch all and filter
async function query4() {
  const snapshot = await getDocs(collection(db, "teams"));
  const results = snapshot.docs
    .map((d) => d.data())
    .filter((team) => team.country !== "Spain");
  console.log("Q4 - Teams not in Spain:", results);
  displayResults("Q4: All teams not in Spain", results);
}

// Q5: All teams not in Spain or England
async function query5() {
  const snapshot = await getDocs(collection(db, "teams"));
  const results = snapshot.docs
    .map((d) => d.data())
    .filter((team) => team.country !== "Spain" && team.country !== "England");
  console.log("Q5 - Teams not in Spain or England:", results);
  displayResults("Q5: All teams not in Spain or England", results);
}

// Q6: Teams in Spain with more than 700M fans
async function query6() {
  const q = query(
    collection(db, "teams"),
    where("country", "==", "Spain"),
    where("worldwideFansMillions", ">", 700),
  );
  const snapshot = await getDocs(q);
  const results = snapshot.docs.map((d) => d.data());
  console.log("Q6 - Spain teams with > 700M fans:", results);
  displayResults("Q6: Teams in Spain with more than 700M fans", results);
}

// Q7: Teams with fans between 500M and 600M
async function query7() {
  const q = query(
    collection(db, "teams"),
    where("worldwideFansMillions", ">=", 500),
    where("worldwideFansMillions", "<=", 600),
  );
  const snapshot = await getDocs(q);
  const results = snapshot.docs.map((d) => d.data());
  console.log("Q7 - Teams with 500M-600M fans:", results);
  displayResults("Q7: Teams with fans between 500M and 600M", results);
}

// Q8: Teams where Ronaldo is a top scorer
async function query8() {
  const q = query(
    collection(db, "teams"),
    where("topScorers", "array-contains", "Ronaldo"),
  );
  const snapshot = await getDocs(q);
  const results = snapshot.docs.map((d) => d.data());
  console.log("Q8 - Teams with Ronaldo as top scorer:", results);
  displayResults("Q8: Teams where Ronaldo is a top scorer", results);
}

// Q9: Teams where Ronaldo, Maradona, or Messi is a top scorer
async function query9() {
  const q = query(
    collection(db, "teams"),
    where("topScorers", "array-contains-any", ["Ronaldo", "Maradona", "Messi"]),
  );
  const snapshot = await getDocs(q);
  const results = snapshot.docs.map((d) => d.data());
  console.log("Q9 - Teams with Ronaldo, Maradona, or Messi:", results);
  displayResults(
    "Q9: Teams where Ronaldo, Maradona, or Messi is a top scorer",
    results,
  );
}

// ============================================================
// TASK 3: Updating data
// ============================================================

// Helper: find a document ID by team name
async function getDocIdByName(teamName) {
  const q = query(collection(db, "teams"), where("teamName", "==", teamName));
  const snapshot = await getDocs(q);
  if (snapshot.empty) {
    console.log(`No team found with name: ${teamName}`);
    return null;
  }
  return snapshot.docs[0].id;
}

// 3a-1: Update Real Madrid fans + team name
async function updateRealMadrid() {
  const id = await getDocIdByName("Real Madrid");
  if (!id) return;
  await updateDoc(doc(db, "teams", id), {
    teamName: "Real Madrid FC",
    worldwideFansMillions: 811,
  });
  console.log("Real Madrid updated.");
}

// 3a-2: Update Barcelona fans + team name
async function updateBarcelona() {
  const id = await getDocIdByName("Barcelona");
  if (!id) return;
  await updateDoc(doc(db, "teams", id), {
    teamName: "FC Barcelona",
    worldwideFansMillions: 747,
  });
  console.log("Barcelona updated.");
}

// 3a-3: Update Real Madrid top scorers (remove Hazard, add Crispo)
async function updateRealMadridScorers() {
  const id = await getDocIdByName("Real Madrid FC"); // name was changed above
  if (!id) return;
  await updateDoc(doc(db, "teams", id), {
    topScorers: arrayRemove("Hazard"),
  });
  await updateDoc(doc(db, "teams", id), {
    topScorers: arrayUnion("Crispo"),
  });
  console.log("Real Madrid scorers updated.");
}

// 3a-4: Update Barcelona top scorers (remove Puyol, add Deco)
async function updateBarcelonaScorers() {
  const id = await getDocIdByName("FC Barcelona"); // name was changed above
  if (!id) return;
  await updateDoc(doc(db, "teams", id), {
    topScorers: arrayRemove("Puyol"),
  });
  await updateDoc(doc(db, "teams", id), {
    topScorers: arrayUnion("Deco"),
  });
  console.log("Barcelona scorers updated.");
}

// 3b: Add jersey colors for Real Madrid and Barcelona
async function addJerseyColors() {
  const rmId = await getDocIdByName("Real Madrid FC");
  const barcaId = await getDocIdByName("FC Barcelona");

  const rmColor = { color: { home: "White", away: "Black" } };
  const barcaColor = { color: { home: "Red", away: "Gold" } };

  if (rmId) await updateDoc(doc(db, "teams", rmId), rmColor);
  if (barcaId) await updateDoc(doc(db, "teams", barcaId), barcaColor);
  console.log("Jersey colors added.");
}

// 3c-3d: Update away jersey colors
async function updateAwayColors() {
  const rmId = await getDocIdByName("Real Madrid FC");
  const barcaId = await getDocIdByName("FC Barcelona");

  if (rmId) await updateDoc(doc(db, "teams", rmId), { "color.away": "Purple" });
  if (barcaId)
    await updateDoc(doc(db, "teams", barcaId), { "color.away": "Pink" });
  console.log("Away jersey colors updated.");
}

// ============================================================
// RUN EVERYTHING
// Comment out tasks you've already completed to avoid re-running them.
// ============================================================

// TASK 1 — run once then comment out
// addTeams();

// TASK 2 — queries (all display to page)
query1();
query2();
query3();
query4();
query5();
query6();
query7();
query8();
query9();

// TASK 3 — run each once then comment out
// updateRealMadrid();
// updateBarcelona();
// updateRealMadridScorers();
//updateBarcelonaScorers();
// addJerseyColors();
// updateAwayColors();
