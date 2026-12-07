/**
 * Every word on the site lives here.
 *
 * Lines marked EDIT are placeholders or guesses. Fix them before going live.
 */

export const site = {
  name: "Maldika", // EDIT: full name if you want it on the site
  handle: "mbk",
  role: "AI engineer, master's student",
  location: "Virginia",
  url: "https://example.com", // EDIT: your real domain once you have it

  intro:
    "I build AI agents and the full-stack apps around them. The part I like most is the middle bit — sitting with the people who have the problem, then figuring out what the model actually needs to do for them.",

  now: "Doing my master's in AI and looking for internships and roles where I can build real things with AI and software, from agents and ML to full-stack products.",

  story:
    "I did my bachelor's in computer systems engineering at Sunderland, where my research on deep learning for brain tumour detection got picked as one of the top papers in my cohort. Then I joined a startup in Nepal as a full-stack developer, building for real clients with real deadlines, which taught me more than any course. Now I'm doing my master's in AI here in the United States.",

  offDuty: "Off the laptop I'm playing a lot of tennis and doing boxing lately.",

  links: [
    { label: "GitHub", href: "https://github.com/mdkbk" }, // EDIT
    { label: "LinkedIn", href: "https://www.linkedin.com/in/maldika" }, // EDIT
    { label: "Resume", href: "/Maldika-Resume.pdf" }, // file lives at public/Maldika-Resume.pdf
  ],

  projects: [
    {
      slug: "femalogy",
      title: "Femalogy",
      year: "2026",
      kind: "Health AI, full-stack",
      summary:
        "Evidence-based cycle syncing. It tracks the cycle, shows which phase she's in and gives phase guidance where every tip carries an evidence grade and its peer-reviewed sources. Over time it learns her own pattern from check-ins.",
      detail:
        "The prediction engine blends her own cycles with population data, so it's useful from day one and gets more personal with every cycle. It also catches a missed log instead of letting it wreck the estimate. I backtested it on 1,665 real cycles from 159 women, testing only on women it never trained on. Since it's health data, it's built that way too: EU hosting, encrypted notes, explicit consent and one-click account deletion.",
      highlights: [
        { value: "2.2 days", label: "average prediction error" },
        { value: "80%", label: "of real dates land inside the predicted range" },
        { value: "2.1 vs 6.2", label: "days off after a missed log, vs the usual median-of-last-six" },
      ],
      stack: ["Python", "FastAPI", "PostgreSQL", "React", "TypeScript"],
      link: "https://femalogy.onrender.com/",
    },
    {
      slug: "assigent",
      title: "Assigent",
      year: "2026", // EDIT
      kind: "AI copilot, local LLM",
      summary:
        "An academic copilot that runs entirely on a local LLM, so it's free and nothing leaves your laptop. It tracks assignment deadlines and sends reminders, breaks down what an assignment is actually asking for, drafts a solution, then reviews the draft like a strict professor before a final submission checklist.",
      detail:
        "FastAPI backend talking to Ollama for local inference, with a Next.js front end. Each job is its own step (read the brief, draft, review, checklist), so the reviewer pass can catch what the draft missed. EDIT: add the hardest part, or anything you learned.",
      stack: ["Python", "FastAPI", "Ollama", "Next.js"],
      link: "", // optional repo or demo link
    },
    {
      slug: "construction-estimator",
      title: "AI construction cost estimation",
      year: "2024",
      kind: "Full-stack developer at DalloTech",
      summary:
        "Led the backend design for a construction cost-estimation platform while it was still in its early phase: the relational schema and the calculation logic behind its core estimates.",
      detail:
        "The interesting part was the estimate itself: getting the schema and the calculation logic right so the numbers hold up. The other half of the job was the people side, sitting with clients who weren't technical and turning what they asked for into a design the team could build.",
      stack: ["React", "Node.js", "Express", "MySQL", "MongoDB"],
      link: "",
    },
    {
      slug: "rice-leaf",
      title: "Rice leaf disease detection",
      year: "2023", // EDIT: check the year
      kind: "Computer vision",
      summary:
        "A CNN that spots disease in rice leaf photos. Built the whole data pipeline first — collecting, cleaning, preprocessing, quality checks — then trained it to 91% accuracy.",
      detail:
        "Most of the time went into the data, not the model. I ran error analysis to see which diseases it kept confusing and why, then fixed the data behind those mistakes and tuned hyperparameters. Cleaning the data moved the accuracy more than tweaking layers did.",
      stack: ["Python", "TensorFlow", "CNN", "Data pipeline"],
      link: "",
    },
  ],


};
