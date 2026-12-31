const profileData = {
  name: ["Mohammed Fahad Hossion", "Fahad"],
  designation: ["student", "web developer", "Dreamer"],
  experience: [],
  address: ["Chauddagram, Cumilla, Bangladesh", "Luxembourg"],
  cv: "https://drive.google.com/file/d/1xq56V054Ho5pP49hElgaiySbqWKBuGsG/view?usp=sharing",
  links: {
    github: "https://github.com/ks-fahad/",
    facebook: "https://www.facebook.com/ksfahadself/",
    instagram: "https://www.instagram.com/ksfahad.self/",
    youtube: "https://www.youtube.com/@KSFahad",
    twitter: "https://twitter.com/KSFahadSelf",
    threads: "https://www.threads.net/@ksfahad.self",
    researchgate: "",
    googlescholar: "",
    profile: "https://ks-fahad.vercel.app/",
  },
  about: {
    details:
      "A computer science student who always tries to learn something interesting. Here, you will be told some information about me and my life. Firstly, in my life, I always try to be humble about learning new things and I am always hungry for knowledge that will help me achieve success in life.",
    interest: {
      learning: [
        ["Information Security Analyst", "https://i.ibb.co/r212RZw/What-Is-A-Cyber-Security-Analyst.jpg", "#1561ad"],
        ["Artificial Intelligence Engineer", "https://i.ibb.co/zbwK1xV/latest-automation-projecst-for-engineers-min.jpg", "#663366"],
        ["Data Scientist", "https://i.ibb.co/NsF4yDq/Data-Analyst.webp", "#20B2AA"],
        ["Astronomer", "https://venturebeat.com/wp-content/uploads/2023/12/nuneybits_vector_art_of_an_astronomer_4dd4ac40-ecb2-4243-a77d-4598213bdf1f.webp", "#2E8B57"],
        ["Bioinformatics Analyst", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3Qh0qjvV3kfgDFCR8aZCVHyUWed-N_1tHRA&s", "#4f5f76"],
      ],
      regular: [
        ["Drawing", "https://i.ibb.co/4SbbFf5/Adobe-Stock-62652907-1.webp", "#D2B48C"],
        ["Writing", "https://images.squarespace-cdn.com/content/v1/537cad0be4b02cb9fe04985f/1438704698248-TWKUDI932Y2VXOXNAUCJ/Writing.jpg", "#C0C0C0"],
        ["Music", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxvYUv60-oo9ovqtZBydFgfUwjZubUoLe-iQ&s", "#DDA0DD"],
        ["Shopping", "https://i.ibb.co/Ptmv40p/images.jpg", "#D8BFD8"],
        ["Cooking", "https://i.ibb.co/RYpdfr3/cooking.jpg", "#B0C4DE"],
        ["Travelling", "https://i.ibb.co/6rwR8t0/travelling1.jpg", "#F0E68C"],
      ],
    },
  },
  blogMsg: [
    "Here you will find all the updated posts related to my blog. I categorize all blogs to find your specific want and you can search blogs using search option.",
    "- Thank you for being with Me",
  ],
  footer: "©Md_Fahad_Hossion, Last Updated 10 September, 2024",
};

const bgIntro = "/assets/bg_introTop-4ea4a60c.png";
const avatarImg = "/assets/user3.21-803674e9.png";

const programmingSkills = [
  { name: "JavaScript", percent: 70 },
  { name: "PHP", percent: 70 },
  { name: "HTML", percent: 80 },
  { name: "CSS", percent: 80 },
  { name: "JAVA", percent: 65 },
  { name: "C/C++", percent: 70 },
  { name: "Python", percent: 75 },
  { name: "SQL", percent: 70 },
  { name: "Bash", percent: 50 },
];

const toolsByCategory = {
  Visualisation: ["Matplotlib", "Seaborn"],
  "Data Handling": ["Numpy", "OpenCV", "Pandas"],
  "Machine Learning": ["Scikit-learn", "Keras", "PyTorch", "TensorFlow", "NLTK"],
  Frameworks: ["Bootstrap", "Next.JS", "Django"],
  "Operating Systems": ["Windows", "Linux", "Android", "iOS"],
  "Document Creation": ["LaTex", "MS Office", "Google Docs"],
  "Other Tools": ["Figma", "Lucidchart", "Visual Paradigm", "Dbdiagram"],
};

const educationList = [
  { id: 0, degree: ["JSC", "Junior School Certificate"], major: "Science", year: [true, "2015"], institute: "Nalghor High School", board: "Cumilla Board", result: "GPA 4.84 out of 5", country: "BD" },
  { id: 1, degree: ["SSC", "Secondary School Certificate"], major: "Science", year: [true, "2017"], institute: "Nalghor High School", board: "Cumilla Board", result: "GPA 4.89 out of 5", country: "BD" },
  { id: 2, degree: ["HSC", "Higher Secondary Certificate"], major: "Science", year: [true, "2019"], institute: "Cumilla Goverment City College", board: "Cumilla Board", result: "GPA 4.5 out of 5", country: "BD" },
  { id: 3, degree: ["BSc", "Bachelor of Science"], major: "Computer Science & Engineering", year: [true, "2024"], institute: "Green University of Bangladesh", board: "Dhaka", result: "CGPA 3.6 out of 4", country: "BD" },
  { id: 4, degree: ["MSc", "Master of Science"], major: "CyberSecurity and Cyber Defense", year: [false, "2026", "October"], institute: "University of Luxembourg", board: "Luxembourg", result: "CGPA 3.84 out of 4", country: "LUX" },
];

function scrollHorizontal(direction, elementId) {
  const el = document.getElementById(elementId);
  if (!el) return;
  const step = (window.innerWidth / 3) * 2;
  if (direction === "right") el.scrollBy({ left: -step, behavior: "smooth" });
  if (direction === "left") el.scrollBy({ left: step, behavior: "smooth" });
}

function startTypewriter(targetEl, texts, delay = 150) {
  let textIndex = 0;
  let charIndex = 0;

  function tick() {
    const currentText = texts[textIndex];
    if (charIndex < currentText.length) {
      charIndex += 1;
      targetEl.textContent = currentText.substring(0, charIndex);
      setTimeout(tick, delay);
    } else {
      setTimeout(() => {
        textIndex = (textIndex + 1) % texts.length;
        charIndex = 0;
        tick();
      }, delay);
    }
  }

  tick();
}

function startBlinkingBadge(badgeEl) {
  let visible = true;
  setInterval(() => {
    visible = !visible;
    badgeEl.style.boxShadow = `0 0 ${visible ? "4px" : "0"} white`;
  }, 500);
}

function createSocialButton(label, href, hoverBg, hoverColor) {
  const link = document.createElement("a");
  link.textContent = label;
  link.href = href || "#";
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.style.cssText = `
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border-radius: 999px;
    padding: 8px 10px;
    margin: 4px auto;
    text-decoration: none;
    background-color: white;
    color: black;
    font-size: 12px;
    font-weight: 600;
    transition: all 0.4s ease-in-out;
  `;

  link.addEventListener("mouseenter", () => {
    link.style.transform = "scale(1.1)";
    link.style.backgroundColor = hoverBg;
    link.style.color = hoverColor;
  });

  link.addEventListener("mouseleave", () => {
    link.style.transform = "scale(1)";
    link.style.backgroundColor = "white";
    link.style.color = "black";
  });

  return link;
}

function renderIntroSection(container) {
  container.innerHTML = "";
  container.id = "Intro";

  const row = document.createElement("div");
  row.style.cssText = `
    display: flex;
    flex-wrap: wrap;
    padding: 20px 10px 0 10px;
    min-height: 85vh;
    background-color: #040D12;
    background-image: url("${bgIntro}");
    background-size: cover;
    background-repeat: no-repeat;
    background-position: center center;
  `;

  const leftCol = document.createElement("div");
  leftCol.style.cssText = "flex: 1 1 65%; color: white; margin: auto 0; padding: 12px;";

  const badge = document.createElement("span");
  badge.textContent = profileData.name[0];
  badge.style.cssText = `
    font-size: 10px;
    padding: 4px;
    color: black;
    border-radius: 5px;
    background-color: #93B1A6;
    text-transform: uppercase;
  `;
  startBlinkingBadge(badge);

  const greeting = document.createElement("h4");
  greeting.textContent = `HI! I'M ${profileData.name[1]}`;
  greeting.style.cssText = "padding-top: 12px; text-transform: uppercase; font-weight: bold;";

  const roleLine = document.createElement("h4");
  roleLine.style.cssText = "padding-bottom: 8px; color: #0dcaf0; text-transform: uppercase; font-weight: bold;";
  const prefix = document.createElement("span");
  prefix.textContent = "I'M A ";
  const typedSpan = document.createElement("span");
  const dot = document.createElement("span");
  dot.textContent = ".";
  dot.style.color = "white";
  roleLine.append(prefix, typedSpan, dot);
  startTypewriter(typedSpan, profileData.designation, 150);

  const details = document.createElement("div");
  details.textContent = profileData.about.details;
  details.style.cssText = "text-align: justify; font-size: 18px;";

  leftCol.append(badge, greeting, roleLine, details);

  const rightCol = document.createElement("div");
  rightCol.style.cssText = "flex: 1 1 25%; display: flex; padding-top: 12px;";

  const outerRing = document.createElement("div");
  outerRing.style.cssText = `
    margin-top: auto;
    padding: 12px 12px 0 12px;
    width: 100%;
    border-top-left-radius: 999px;
    border-top-right-radius: 999px;
    background-color: #0bb5d8;
    box-shadow: 0 0 5px white;
  `;

  const innerCard = document.createElement("div");
  innerCard.style.cssText = `
    border-top-left-radius: 999px;
    border-top-right-radius: 999px;
    display: flex;
    flex-wrap: wrap;
    padding: 20px 8px 8px 8px;
    min-height: 50vh;
    background-color: #077990;
    overflow: hidden;
  `;

  const imgWrap = document.createElement("div");
  imgWrap.style.cssText = "text-align: center; margin-top: auto; width: 100%; padding: 0 8px;";
  const img = document.createElement("img");
  img.src = avatarImg;
  img.alt = "Profile";
  img.style.cssText = "width: auto; height: 40vh; border-top-left-radius: 999px; border-top-right-radius: 999px;";
  imgWrap.appendChild(img);

  const bar = document.createElement("div");
  bar.style.cssText = `
    width: 100%;
    text-align: center;
    padding: 4px 8px;
    margin: 0 4px;
    display: flex;
    align-items: center;
    background-color: rgba(0, 0, 0, 0.4);
    border-radius: 30px;
    backdrop-filter: blur(10px);
    max-height: 60px;
    overflow: hidden;
  `;

  bar.append(
    createSocialButton("YouTube", profileData.links.youtube, "red", "white"),
    createSocialButton("Scholar", profileData.links.googlescholar, "black", "white"),
    createSocialButton("GitHub", profileData.links.github, "black", "white"),
    createSocialButton("X", profileData.links.twitter, "black", "white")
  );

  innerCard.append(imgWrap, bar);
  outerRing.appendChild(innerCard);
  rightCol.appendChild(outerRing);

  row.append(leftCol, rightCol);
  container.appendChild(row);
}

function renderSkillsSection(container) {
  container.innerHTML = "";

  const wrapper = document.createElement("div");
  wrapper.style.cssText = `
    display: flex;
    flex-wrap: wrap;
    margin: 4px;
    padding: 12px 8px;
    background-color: rgba(0, 0, 0, 0.4);
    font-size: 13px;
  `;

  const leftCol = document.createElement("div");
  leftCol.style.cssText = "flex: 1 1 50%; padding: 8px 0;";

  const bars = [];
  programmingSkills.forEach((skill) => {
    const row = document.createElement("div");
    row.style.cssText = "display: flex; margin: 4px 4px 8px 4px;";

    const label = document.createElement("div");
    label.textContent = skill.name;
    label.style.cssText = `
      width: 25%;
      padding: 4px;
      border: 2px solid black;
      border-right: 0;
      background-color: #040D12;
      color: white;
      word-break: break-word;
    `;

    const track = document.createElement("div");
    track.style.cssText = `
      width: 75%;
      background-color: #f8f9fa;
      border: 2px solid black;
      border-left: 0;
      display: flex;
    `;

    const fill = document.createElement("div");
    fill.textContent = "0%";
    fill.style.cssText = `
      width: 0%;
      background-color: #0dcaf0;
      color: black;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: width 2s linear;
    `;

    track.appendChild(fill);
    row.append(label, track);
    leftCol.appendChild(row);
    bars.push({ fill, target: skill.percent });
  });

  const rightCol = document.createElement("div");
  rightCol.style.cssText = "flex: 1 1 50%; padding: 8px 0;";

  const toolTags = [];
  Object.keys(toolsByCategory).forEach((category) => {
    const row = document.createElement("div");
    row.style.cssText = "display: flex; margin: 4px 4px 8px 4px; border: 2px solid black;";

    const catCell = document.createElement("div");
    catCell.style.cssText = `
      width: 25%;
      display: flex;
      padding: 0 4px;
      background-color: #040D12;
      color: white;
      word-break: break-word;
    `;
    const catSpan = document.createElement("span");
    catSpan.textContent = category;
    catSpan.style.margin = "auto 0";
    catCell.appendChild(catSpan);

    const toolsCell = document.createElement("div");
    toolsCell.style.cssText = `
      width: 75%;
      padding: 4px 8px;
      background-color: #f8f9fa;
      display: flex;
      flex-wrap: wrap;
    `;

    toolsByCategory[category].forEach((tool) => {
      const tag = document.createElement("span");
      tag.textContent = tool;
      tag.style.cssText = `
        margin: 4px 4px 4px 0;
        background-color: #0dcaf0;
        color: white;
        white-space: nowrap;
        padding: 0;
        overflow: hidden;
        opacity: 0;
        max-width: 0;
        transition: all 0.8s linear;
      `;
      toolsCell.appendChild(tag);
      toolTags.push(tag);
    });

    row.append(catCell, toolsCell);
    rightCol.appendChild(row);
  });

  wrapper.append(leftCol, rightCol);
  container.appendChild(wrapper);

  function updateOnScroll() {
    const blogsEl = document.getElementById("Blogs");
    const aboutEl = document.getElementById("About-Me");
    const y = window.scrollY;
    const inRange =
      aboutEl &&
      y >= aboutEl.offsetTop - 60 &&
      (!blogsEl || y <= blogsEl.offsetTop - 60);

    bars.forEach(({ fill, target }) => {
      const val = inRange ? target : 0;
      fill.style.width = `${val}%`;
      fill.textContent = `${val}%`;
    });

    toolTags.forEach((tag) => {
      if (inRange) {
        tag.style.padding = "0 5px";
        tag.style.opacity = "1";
        tag.style.maxWidth = "200px";
      } else {
        tag.style.padding = "0";
        tag.style.opacity = "0";
        tag.style.maxWidth = "0";
      }
    });
  }

  window.addEventListener("scroll", updateOnScroll);
  updateOnScroll();
}

// Example usage on a page with <div id="intro-root"></div> and <div id="skills-root"></div>:
// renderIntroSection(document.getElementById("intro-root"));
// renderSkillsSection(document.getElementById("skills-root"));
