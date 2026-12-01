export const profile = {
  name: 'Aro Ladiska A',
  nameLines: ['Aro', 'Ladiska A'],
  roles: ['AI/ML Engineer', 'Machine Learning', 'Deep Learning', 'Generative AI'],
  tagline: 'AI/ML Engineer | Machine Learning | Deep Learning | Generative AI',
  location: 'Sivagangai, Tamil Nadu, India',
  email: 'aroladiskaofficial@gmail.com',
  phone: '+91 8015233517',
  links: { LinkedIn: 'https://www.linkedin.com/in/aro-ladiska-a-11g120910', GitHub: 'https://github.com/Aro-Ladiska', Portfolio: 'https://example.com/' },
  resume: '/aro-ladiska-resume.pdf',
  about: 'Computer Science Engineering student with a strong interest in Artificial Intelligence, UI/UX design, and frontend development. Passionate about building innovative, user-friendly solutions through hands-on projects and continuous learning. Foundational knowledge of Python, SQL, Java, and modern web technologies, with a keen interest in applying technology to solve real-world problems.',
  lookingFor: 'I’m looking for opportunities to apply machine learning and frontend development to real-world problems while continuing to learn through hands-on work.',
};

export const skills = {
  Programming: ['Python', 'Java', 'C', 'C++', 'SQL'],
  'Machine Learning': ['Regression', 'Classification', 'Clustering', 'Feature Engineering', 'Model Evaluation', 'Time-Series Forecasting', 'Scikit-learn', 'XGBoost'],
  'Deep Learning': ['CNNs', 'Transfer Learning', 'EfficientNet', 'TensorFlow', 'PyTorch'],
  'Generative AI': ['RAG', 'Embeddings', 'LLMs', 'Prompt Engineering', 'AI Agents'],
  'Data & Databases': ['Pandas', 'NumPy', 'MongoDB', 'Snowflake'],
  'Web Development': ['FastAPI', 'Streamlit', 'React', 'Full-Stack Development'],
  'IoT & Embedded': ['ESP32', 'MQTT', 'Sensor Integration'],
  Tools: ['Git', 'GitHub', 'VS Code', 'Jupyter Notebook', 'Power BI'],
};

export const orbitSkills = ['Python', 'XGBoost', 'TensorFlow', 'PyTorch', 'RAG', 'SQL', 'FastAPI', 'React', 'ESP32', 'MQTT', 'Snowflake', 'Pandas'];
export const marquee = ['PYTHON', 'XGBOOST', 'TENSORFLOW', 'PYTORCH', 'RAG', 'REACT', 'FASTAPI', 'SQL'];

export const projects = [
  {
    slug: 'demandcast-ai', title: 'DemandCast AI', subtitle: 'Intelligent Demand Forecasting System', kind: 'forecast', category: 'Machine Learning',
    tags: ['Python', 'XGBoost'], summary: 'An open-source forecasting toolkit for historical retail sales, with a dashboard, CLI, and Python workflow.',
    intro: 'DemandCast AI turns historical retail sales into demand forecasts. It combines preprocessing and time-series feature engineering with a benchmark across three forecasting models.',
    points: ['Built an ML demand forecasting system on historical retail sales data using preprocessing and time-series feature engineering.', 'Benchmarked XGBoost, Random Forest, and Seasonal Naive models; best model achieved a WAPE of 9.71%.', 'Released as an open-source toolkit with a dashboard, CLI, and Python workflow, deployed as a live web app.'],
    metric: '9.71%', metricLabel: 'WAPE', outcome: 'The best model achieved 9.71% Weighted Absolute Percentage Error (WAPE). The toolkit was released as open source and deployed as a live web app.',
  },
  {
    slug: 'smart-city-digital-twin', title: 'Smart City Digital Twin', kind: 'city', category: 'IoT & Machine Learning',
    tags: ['ESP32', 'MQTT', 'ML'], summary: 'A real-time city monitoring digital twin powered by MQTT and ESP32 sensor data.',
    intro: 'The digital twin connects live sensor readings from ESP32 devices to a monitoring and prediction workflow. MQTT carries the sensor data, and the visualizations run across a distributed multi-laptop setup.',
    points: ['Developed an IoT digital twin integrating ESP32 devices, real-time sensor data, and MQTT for intelligent city monitoring.', 'Implemented multiple ML models for prediction and monitoring on live IoT data, with a distributed multi-laptop setup for real-time visualization.'],
    outcome: 'Live IoT data supported both prediction and monitoring, with real-time visualization across multiple laptops.',
  },
  {
    slug: 'ai-powered-emotion-detector', title: 'AI-Powered Emotion Detector', kind: 'face', category: 'Computer Vision',
    tags: ['Python', 'OpenCV', 'DeepFace'], summary: 'Facial emotion recognition with annotated image output and clear feedback for missing inputs.',
    intro: 'The tool loads a facial image, checks it for a detectable face, and annotates the output image with the dominant emotion predicted by DeepFace.',
    points: ["Facial emotion recognition tool using DeepFace's pretrained models to classify the dominant emotion (happy, sad, angry, neutral, surprise, fear, disgust).", 'Used OpenCV for image loading, error handling, and annotating the emotion on the output image.', 'Pipeline degrades gracefully when no face is detected and gives clear feedback when an image is missing.'],
    outcome: 'The workflow produces an annotated image when a face is detected and gives clear feedback when the input cannot be processed.',
  },
  {
    slug: 'ai-sql-query-generator', title: 'AI SQL Query Generator', kind: 'database', category: 'Generative AI',
    tags: ['Python', 'SQLite', 'Pandas', 'Gemini API', 'Streamlit'], summary: 'Generates SQL from natural language and displays SQLite query results in interactive tables.',
    intro: 'The tool uses the Gemini API to turn a natural-language question into SQL. It explains the query in plain language and surfaces the SQLite results in a Streamlit interface.',
    points: ['Converts natural language into SQL queries using the Gemini API, with plain-language explanations of each query.', 'Used structured prompt templates for accurate generation and showed SQLite results as interactive tables in Streamlit.'],
    outcome: 'Users can read the generated SQL and its explanation alongside the interactive results table.',
  },
  {
    slug: 'self-diagnosing-edge-devices', title: 'Self-Diagnosing Edge Devices', kind: 'chip', category: 'Embedded Systems',
    tags: ['Embedded Systems', 'TinyML', 'STM32', 'UART'], summary: 'On-device fault detection, trust scoring, and bounded self-repair for STM32 sensor readings.',
    intro: 'This STM32 project monitors device health locally. It combines fault classification and a virtual sensor to detect issues and assess the trustworthiness of sensor readings.',
    points: ['On-device health monitoring system for STM32 that detects sensor and hardware faults and assigns a trust score to each sensor reading, with no cloud dependency.', 'Designed a lightweight TinyML fault classifier and a regression-based virtual sensor with bounded self-repair and UART-based fault reporting.'],
    outcome: 'Fault detection and sensor trust scoring run directly on the device, with fault reports available over UART.',
  },
];

export const experience = [
  { title: 'Front-End Developer', organization: 'QixArc', period: 'Current', summary: 'Currently working as a front-end developer at QixArc.' },
  { title: 'Machine Learning Intern', organization: 'Phoneix Softtech', summary: 'Gained practical knowledge of key ML and AI concepts through hands-on learning and projects.', points: ['Explored core machine learning and artificial intelligence concepts.', 'Applied those concepts through hands-on learning and project work.'], tags: ['Machine Learning', 'Artificial Intelligence'] },
  { title: 'Java Programming Virtual Internship', organization: 'CodSoft', summary: 'Worked on Java fundamentals and practical tasks; improved problem solving and code structuring.', points: ['Practiced Java fundamentals through programming tasks.', 'Developed problem-solving skills and improved how Java code was structured.'], tags: ['Java', 'Problem Solving'] },
];

export const education = [
  { title: 'B.E. Computer Science and Engineering', organization: 'PSNA College of Engineering & Technology', location: 'Dindigul', period: '2024–2028', result: 'CGPA: 8.40', summary: 'Pursuing a B.E. in Computer Science and Engineering at PSNA College of Engineering & Technology in Dindigul during the 2024–2028 program.' },
  { title: 'Higher Secondary (12th)', organization: 'Holy Spirit Matriculation Higher Secondary School', location: 'Kalayarkovil', period: '2024', result: '91%', summary: 'Completed Higher Secondary studies in Kalayarkovil in 2024 with a score of 91%.' },
];

export const certifications = [
  { title: 'Snowflake Training', label: '7-day program, July 2026', summary: 'Completed a seven-day training program on Snowflake in July 2026.', tags: ['Snowflake'] },
  { title: 'AWS Generative AI Certification', summary: 'Certification focused on generative AI in the AWS ecosystem.', tags: ['AWS', 'Generative AI'] },
  { title: 'MongoDB Certification', summary: 'Certification focused on MongoDB.', tags: ['MongoDB', 'Databases'] },
  { title: 'Full Stack Development MERN', summary: 'Full-stack development training focused on the MERN stack.', tags: ['MongoDB', 'Express', 'React', 'Node.js'] },
  { title: 'AI Certification', summary: 'Certification in artificial intelligence.', tags: ['Artificial Intelligence'] },
  { title: 'Oracle Certification – Java and SQL', summary: 'Oracle certification covering Java and SQL.', tags: ['Java', 'SQL'] },
];

export const achievements = [
  { title: 'HackXtreme 2025', label: 'Selected as a Performer Team', summary: 'The team was selected as a Performer Team at HackXtreme 2025.' },
  { title: 'TEChgium 2026 (10th Edition)', label: 'Presentation Round Finalist', summary: 'Reached the presentation round as a finalist in the 10th edition of TEChgium.' },
  { title: 'TN Skills Ideathon', label: 'Ideathon Finalist', summary: 'Reached the finalist stage of the TN Skills Ideathon.' },
];

export const activities = [
  { title: 'Detail Oriented Team', label: 'itel Foundation Build Club', summary: 'Built a bug convertor and a sound-reactive LED ring with the Detail Oriented Team.', tags: ['Bug convertor', 'Sound-reactive LED ring'] },
  { title: 'HACK THE FUTURE', label: 'AI Agents / n8n', summary: 'Took part in HACK THE FUTURE, an activity focused on AI agents and n8n.', tags: ['AI Agents', 'n8n'] },
  { title: 'Member, WiCyS Club', summary: 'Member of the WiCyS Club.' },
  { title: 'Member, Build Club', summary: 'Member of the Build Club.' },
];

export const interests = ['Artificial Intelligence', 'Machine Learning', 'Deep Learning', 'Computer Vision', 'Generative AI', 'RAG', 'Agentic AI', 'Predictive Analytics', 'AI Engineering'];

export const sections = [
  { id: 'about', nav: 'About', title: 'About', heading: 'About me', intro: 'A Computer Science Engineering student interested in AI, UI/UX design, and frontend development.', visual: 'network' },
  { id: 'skills', nav: 'Skills', title: 'Skills', heading: 'Technical skills', intro: 'Eight skill categories spanning programming, applied AI, web development, and embedded systems.', visual: 'orbit' },
  { id: 'projects', nav: 'Projects', title: 'Projects', heading: 'Selected projects', intro: 'Five hands-on projects across forecasting, computer vision, generative AI, IoT, and embedded systems.', visual: 'city' },
  { id: 'experience', nav: 'Experience', title: 'Experience', heading: 'Professional experience', intro: 'Currently a front-end developer at QixArc, with internship experience in machine learning at Phoneix Softtech and Java programming through CodSoft.', visual: 'chip' },
  { id: 'education', nav: 'Education', title: 'Education', heading: 'Education', intro: 'B.E. Computer Science and Engineering at PSNA College of Engineering & Technology, Dindigul. CGPA earned to date: 8.40.', visual: 'database' },
  { id: 'certifications', nav: 'Certifications', title: 'Certifications & Training', heading: 'Certifications & training', intro: 'Training and certifications in Snowflake, generative AI, MongoDB, full-stack development, Java, and SQL.', visual: 'orbit' },
  { id: 'achievements', nav: 'Achievements', title: 'Achievements', heading: 'Achievements', intro: 'Performer Team selection at HackXtreme and finalist recognition at TEChgium and the TN Skills Ideathon.', visual: 'network' },
  { id: 'activities', nav: 'Activities', title: 'Workshops & Activities', heading: 'Workshops & activities', intro: 'Hands-on builds, an AI agents workshop, and club memberships.', visual: 'chip' },
  { id: 'interests', nav: 'Interests', title: 'Areas of Interest', heading: 'Areas of interest', intro: 'Artificial intelligence, predictive analytics, and the engineering behind applied AI systems.', visual: 'orbit' },
  { id: 'contact', nav: 'Contact', title: 'Contact', heading: 'Let’s get in touch', intro: 'Have a project, an opportunity, or a question? Send me a message.', visual: 'contact' },
];

export const metadata = {
  home: { title: `${profile.name} | AI/ML Engineer`, description: `${profile.name}, AI/ML engineering portfolio covering machine learning, deep learning, and generative AI.` },
  missing: { title: `Page not found | ${profile.name}`, description: 'This page could not be found. Return to the portfolio homepage.' },
};

export const projectTitle = (project) => [project.title, project.subtitle].filter(Boolean).join(' – ');
