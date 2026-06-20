// Question bank on the life and works of Immanuel Kant.
// Ordered from easiest to hardest. Each question is tagged with a difficulty
// level used by the UI; `answer` is the index (0-3) into `choices`.
const QUESTIONS = [
  {
    difficulty: "Easy",
    question: "In which present-day country was Immanuel Kant born and where did he spend almost his entire life?",
    choices: [
      "The city of Königsberg (now Kaliningrad, Russia)",
      "Berlin, Germany",
      "Vienna, Austria",
      "Geneva, Switzerland"
    ],
    answer: 0,
    explanation: "Kant was born in 1724 in Königsberg, Prussia (today Kaliningrad, Russia), and famously almost never travelled far from it."
  },
  {
    difficulty: "Easy",
    question: "What was Kant's profession for most of his career?",
    choices: [
      "A military officer",
      "A university professor (of logic and metaphysics)",
      "A parish priest",
      "A merchant trader"
    ],
    answer: 1,
    explanation: "Kant became Professor of Logic and Metaphysics at the University of Königsberg in 1770."
  },
  {
    difficulty: "Easy",
    question: "Which 1781 book is Kant's most famous work?",
    choices: [
      "The Wealth of Nations",
      "Thus Spoke Zarathustra",
      "Critique of Pure Reason",
      "Meditations on First Philosophy"
    ],
    answer: 2,
    explanation: "The 'Critique of Pure Reason' (Kritik der reinen Vernunft, 1781) is Kant's central work in epistemology and metaphysics."
  },
  {
    difficulty: "Easy",
    question: "Kant's most famous moral principle is known as the…",
    choices: [
      "Golden Mean",
      "Veil of Ignorance",
      "Categorical Imperative",
      "Social Contract"
    ],
    answer: 2,
    explanation: "The Categorical Imperative is Kant's supreme principle of morality, commanding unconditionally regardless of one's desires."
  },
  {
    difficulty: "Medium",
    question: "Kant called the realization that awoke him from his 'dogmatic slumber.' Which philosopher prompted it?",
    choices: [
      "David Hume",
      "René Descartes",
      "Baruch Spinoza",
      "John Locke"
    ],
    answer: 0,
    explanation: "Kant credited David Hume's skepticism about causation with rousing him from his 'dogmatic slumber.'"
  },
  {
    difficulty: "Medium",
    question: "Which of these is one of Kant's three great 'Critiques'?",
    choices: [
      "Critique of Political Economy",
      "Critique of Judgment",
      "Critique of Dialectical Reason",
      "Critique of Everyday Life"
    ],
    answer: 1,
    explanation: "The three Critiques are the Critique of Pure Reason (1781), Critique of Practical Reason (1788), and Critique of Judgment (1790)."
  },
  {
    difficulty: "Medium",
    question: "In Kant's terms, what is a 'synthetic a priori' judgment?",
    choices: [
      "A claim known only through sensory experience",
      "A claim that is true by definition alone",
      "A claim that adds new information yet is knowable independently of experience",
      "A claim that is neither true nor false"
    ],
    answer: 2,
    explanation: "Synthetic a priori judgments extend knowledge (synthetic) but are justified independently of experience (a priori); explaining how they are possible is a central task of the first Critique."
  },
  {
    difficulty: "Medium",
    question: "Kant argued that space and time are not features of things-in-themselves but…",
    choices: [
      "Pure forms of human sensible intuition",
      "Substances created by God",
      "Illusions with no role in knowledge",
      "Empirical generalizations from experience"
    ],
    answer: 0,
    explanation: "In the 'Transcendental Aesthetic' Kant argues space and time are a priori forms of intuition that structure all our experience."
  },
  {
    difficulty: "Hard",
    question: "Kant labeled his revolutionary approach—objects must conform to our cognition rather than the reverse—by analogy to which scientist?",
    choices: [
      "Galileo Galilei",
      "Nicolaus Copernicus",
      "Isaac Newton",
      "Johannes Kepler"
    ],
    answer: 1,
    explanation: "Kant called this the 'Copernican revolution' in philosophy, reversing the relationship between mind and object."
  },
  {
    difficulty: "Hard",
    question: "What is the German term Kant uses for the unknowable 'thing-in-itself'?",
    choices: [
      "Phänomenon",
      "Vorstellung",
      "Ding an sich (noumenon)",
      "Anschauung"
    ],
    answer: 2,
    explanation: "The 'Ding an sich' (thing-in-itself), or noumenon, is the object as it exists independently of our experience, which Kant holds we cannot know."
  },
  {
    difficulty: "Hard",
    question: "In the 'Groundwork of the Metaphysics of Morals,' the Formula of Humanity commands that we treat humanity…",
    choices: [
      "Always as a means to the greatest happiness",
      "Never as an end but only as a means",
      "Always as an end and never merely as a means",
      "As subordinate to the will of the sovereign"
    ],
    answer: 2,
    explanation: "The Formula of Humanity: act so that you treat humanity, whether in yourself or another, always as an end and never merely as a means."
  },
  {
    difficulty: "Hard",
    question: "Which 1795 essay by Kant outlines conditions for lasting peace and influenced later international institutions like the League of Nations?",
    choices: [
      "Perpetual Peace: A Philosophical Sketch",
      "Religion within the Bounds of Bare Reason",
      "Idea for a Universal History",
      "Anthropology from a Pragmatic Point of View"
    ],
    answer: 0,
    explanation: "'Perpetual Peace' (Zum ewigen Frieden, 1795) proposes a federation of free republics and is a foundational text of liberal internationalism."
  },
  {
    difficulty: "Expert",
    question: "In the Transcendental Dialectic, what does Kant call the contradictions reason falls into when it tries to know the cosmos as a whole (e.g., whether the world has a beginning in time)?",
    choices: [
      "The Paralogisms",
      "The Antinomies of Pure Reason",
      "The Postulates of Empirical Thought",
      "The Schematism"
    ],
    answer: 1,
    explanation: "The Antinomies are pairs of equally arguable thesis/antithesis claims that arise when reason oversteps the bounds of possible experience."
  },
  {
    difficulty: "Expert",
    question: "Kant's 'transcendental unity of apperception' refers to…",
    choices: [
      "The empirical feeling of selfhood given in inner sense",
      "The 'I think' that must be able to accompany all my representations, unifying experience",
      "God's unified knowledge of all things",
      "The harmony between understanding and imagination in beauty"
    ],
    answer: 1,
    explanation: "Apperception is the original, a priori self-consciousness ('the I think') that synthesizes representations into a single unified experience."
  }
];

if (typeof module !== "undefined") { module.exports = QUESTIONS; }
