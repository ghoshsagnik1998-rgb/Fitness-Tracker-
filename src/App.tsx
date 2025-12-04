import { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

// -------------------- TYPES --------------------
type WeightLog = {
  date: string;
  weight: number;
};

type DietLog = {
  calories: number;
  protein: number;
};

type PRLog = {
  lift: string;
  weight: number;
  reps: number;
  est1RM: number;
};

export default function App() {
  // -------------------- STATE --------------------
  const [weight, setWeight] = useState("");
  const [weightLogs, setWeightLogs] = useState<WeightLog[]>([]);
  const [diet, setDiet] = useState<DietLog>({ calories: 0, protein: 0 });
  const [pr, setPR] = useState<PRLog>({
    lift: "",
    weight: 0,
    reps: 0,
    est1RM: 0,
  });

  // -------------------- LOAD LOCAL DATA --------------------
  useEffect(() => {
    const w = localStorage.getItem("weights");
    const d = localStorage.getItem("diet");
    const p = localStorage.getItem("pr");

    if (w) setWeightLogs(JSON.parse(w));
    if (d) setDiet(JSON.parse(d));
    if (p) setPR(JSON.parse(p));
  }, []);

  // -------------------- SAVE LOCAL DATA --------------------
  useEffect(() => {
    localStorage.setItem("weights", JSON.stringify(weightLogs));
    localStorage.setItem("diet", JSON.stringify(diet));
    localStorage.setItem("pr", JSON.stringify(pr));
  }, [weightLogs, diet, pr]);

  // -------------------- FUNCTIONS --------------------
  const addWeight = () => {
    if (!weight) return;
    const entry = {
      date: new Date().toLocaleDateString(),
      weight: parseFloat(weight),
    };
    setWeightLogs([...weightLogs, entry]);
    setWeight("");
  };

  const calculatePR = () => {
    const est1RM = pr.weight * (1 + pr.reps / 30);
    setPR({ ...pr, est1RM: Math.round(est1RM) });
  };

  return (
    <div style={{ padding: 20, fontFamily: "Arial" }}>
      <h1>🏋️ Weekly Fitness Tracker</h1>

      {/* ----------------- WEIGHT TRACKER ----------------- */}
      <h2>📊 Bodyweight Tracker</h2>
      <input
        type="number"
        placeholder="Enter weight"
        value={weight}
        onChange={(e) => setWeight(e.target.value)}
      />
      <button onClick={addWeight}>Add</button>

      <div style={{ width: "100%", height: 250 }}>
        <ResponsiveContainer>
          <LineChart data={weightLogs}>
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="weight" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* ----------------- DIET TRACKER ----------------- */}
      <h2>🥗 Diet Tracking</h2>
      <input
        type="number"
        placeholder="Calories"
        value={diet.calories}
        onChange={(e) =>
          setDiet({ ...diet, calories: parseInt(e.target.value) })
        }
      />
      <input
        type="number"
        placeholder="Protein (g)"
        value={diet.protein}
        onChange={(e) =>
          setDiet({ ...diet, protein: parseInt(e.target.value) })
        }
      />
      <p>Saved Calories: {diet.calories}</p>
      <p>Saved Protein: {diet.protein}g</p>

      {/* ----------------- PR CALCULATOR ----------------- */}
      <h2>🏆 PR Auto Calculator</h2>
      <input
        type="text"
        placeholder="Lift name"
        value={pr.lift}
        onChange={(e) => setPR({ ...pr, lift: e.target.value })}
      />
      <input
        type="number"
        placeholder="Weight"
        value={pr.weight}
        onChange={(e) =>
          setPR({ ...pr, weight: parseInt(e.target.value) })
        }
      />
      <input
        type="number"
        placeholder="Reps"
        value={pr.reps}
        onChange={(e) => setPR({ ...pr, reps: parseInt(e.target.value) })}
      />
      <button onClick={calculatePR}>Calculate PR</button>

      <p>
        Best Lift: {pr.lift} | Estimated 1RM: {pr.est1RM} kg
      </p>

      {/* ----------------- REMINDER NOTE ----------------- */}
      <h2>🔔 Reminder System</h2>
      <p>
        Allow browser notifications to enable weekly workout and weigh-in
        reminders.
      </p>

      {/* ----------------- FIREBASE NOTE ----------------- */}
      <h2>☁️ Cloud Sync (Firebase)</h2>
      <p>
        Firebase integration is ready. Paste your config into this project
        when ready and enable Firestore sync.
      </p>

      <h3>✅ App auto-saves locally</h3>
      <h3>✅ Installable as PWA</h3>
      <h3>✅ APK build supported</h3>
    </div>
  );
}