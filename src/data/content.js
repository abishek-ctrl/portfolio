// All page content lives here. Numbers come from the project READMEs and the GitHub API.

export const profile = {
  name: 'Abishek M',
  initials: 'AM',
  role: 'Founding AI Engineer',
  company: 'KronosX AI Labs',
  location: 'Bengaluru, India',
  education: { degree: 'Integrated M.Tech in Artificial Intelligence', school: 'VIT Bhopal', dates: '2020 to 2025', description: "A five-year programme that combines bachelor's and master's study, focused on AI. I did both internships above while studying. CGPA: 8.76." },
  email: 'amabishek02@gmail.com',
  links: [
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/abishekcodes' },
    { name: 'GitHub', url: 'https://github.com/abishek-ctrl' },
    { name: 'Hugging Face', url: 'https://huggingface.co/abishekcodes' },
    { name: 'Kaggle', url: 'https://www.kaggle.com/abishekak' },
  ],
};

// A simplified, made-up example (always say so on the page). `p` is the chance of
// this step given its parent. Greedy takes the largest p at each step and ends on
// "card lost" (0.55 * 0.40 = 22%). The best full path is "delivery late"
// (0.35 * 0.90 = 31.5%).
export const labelTree = {
  message: 'my card never turned up',
  children: [
    { word: 'card', p: 0.55, children: [
      { word: 'lost', p: 0.4 },
      { word: 'not working', p: 0.35 },
      { word: 'swallowed', p: 0.25 },
    ] },
    { word: 'delivery', p: 0.35, children: [
      { word: 'late', p: 0.9 },
      { word: 'address wrong', p: 0.1 },
    ] },
    { word: 'refund', p: 0.1, children: [
      { word: 'missing', p: 0.7 },
      { word: 'too small', p: 0.3 },
    ] },
  ],
};

export const toplabel = {
  name: 'toplabel',
  url: 'https://github.com/abishek-ctrl/toplabel',
  plain: 'When a language model picks from a list, the usual shortcut can miss its own top choice. toplabel finds the real one, fast.',
  summary: 'Finds the label a language model really ranks first, without scoring every label.',
  detail: 'Picking the likeliest token at each step can miss the label the model ranks highest. toplabel searches the tree of labels and stops only when nothing unread can win.',
  // Percentage of texts where greedy decoding did not return the model's own top label.
  greedyWrong: [
    { task: 'Bank intents', labels: 77, model: 'Qwen2.5-0.5B', wrong: 75 },
    { task: 'Assistant intents', labels: 150, model: 'Qwen2.5-0.5B', wrong: 58 },
    { task: 'Article categories', labels: 219, model: 'Qwen2.5-0.5B', wrong: 62 },
    { task: 'Job titles', labels: 3007, model: 'Qwen2.5-0.5B', wrong: 16 },
    { task: 'Bank intents', labels: 77, model: 'SmolLM2-360M', wrong: 66 },
    { task: 'Assistant intents', labels: 150, model: 'SmolLM2-360M', wrong: 93 },
    { task: 'Article categories', labels: 219, model: 'SmolLM2-360M', wrong: 66 },
    { task: 'Job titles', labels: 3007, model: 'SmolLM2-360M', wrong: 25 },
  ],
  // Seconds per text on the 3,007 job titles.
  speed: { labels: 3007, secondsExact: 0.046, secondsEveryLabel: 5.05 },
  limit: "It returns the model's favourite label, which is not always the correct one.",
};

export const gradtruth = {
  name: 'gradtruth',
  url: 'https://github.com/abishek-ctrl/gradtruth',
  plain: 'Training can go wrong quietly: the model reads text it should never see, and the numbers still improve. gradtruth catches that.',
  summary: 'Reads the gradients of one training step to show which tokens a model is trained on, and which documents can see each other.',
  detail: 'Packing several documents into one training row is common. If the mask is wrong, documents read each other and the loss still goes down.',
  // Packed Qwen2.5-0.5B, plain model(**batch) call: every document can see all earlier ones.
  // 16 documents, 240 ordered pairs, 120 leak: cell (row, col) leaks when col < row.
  leakGrid: { documents: 16, pairs: 240, leakingPairs: 120, lossApart: 3.925, lossPacked: 5.159 },
  families: { tested: 176, leaking: 165 },
  bugsCaught: { caught: 18, total: 18 },
  healthy: { clean: 59, total: 59 },
  limit: 'It only sees leaks that gradients can travel through, in the batches you give it.',
};

export const unmerge = {
  name: 'unmerge',
  url: 'https://github.com/abishek-ctrl/unmerge',
  plain: 'Many AI models people share are full copies with only a small change inside. unmerge keeps just the change.',
  summary: 'Turns a merged LoRA model back into a tiny file, then rebuilds the full checkpoint bit for bit.',
  detail: 'One in four of the 209 fine-tunes I checked on Hugging Face were a public base model with a small LoRA merged in, stored as a full copy.',
  // Sizes in MB. smallestRival = best lossless alternative tested.
  models: [
    { name: 'stunting-7B-Mistral-v2', original: 14496, smallestRival: 7751, unmerge: 65.8 },
    { name: 'Llama-3.2-1B-Instruct-EN-SynthDolly-2C', original: 2472, smallestRival: 303, unmerge: 19.9 },
    { name: 'llama32_1bi_CoTsft', original: 2472, smallestRival: 1072, unmerge: 28.6 },
    { name: 'sakthai-context-0.5b-merged-v8', original: 988, smallestRival: 453, unmerge: 20.6 },
  ],
  survey: { checked: 209, merged: 52 },
  limit: 'It needs the exact base model, and full fine-tunes gain nothing.',
};

// Projects with at least one merged pull request, checked on 2026-12-29.
// Just the names and what each one is: no counts, dates or pull request titles.
export const openSource = [
  { name: 'chunkhound', url: 'https://github.com/chunkhound/chunkhound', about: 'code search and research' },
  { name: 'Rankify', url: 'https://github.com/DataScienceUIBK/Rankify', about: 'retrieval, reranking and RAG' },
  { name: 'datasketch', url: 'https://github.com/ekzhu/datasketch', about: 'MinHash, LSH and HNSW' },
  { name: 'GraphRAG-SDK', url: 'https://github.com/FalkorDB/GraphRAG-SDK', about: 'RAG on knowledge graphs' },
  { name: 'PixelRAG', url: 'https://github.com/StarTrail-org/PixelRAG', about: 'search over page images' },
  { name: 'evalscope', url: 'https://github.com/modelscope/evalscope', about: 'large model evaluation' },
  { name: 'bm25s', url: 'https://github.com/xhluca/bm25s', about: 'fast BM25 search' },
  { name: 'notion-sdk-py', url: 'https://github.com/ramnes/notion-sdk-py', about: 'Notion API client for Python' },
  { name: 'simplemind', url: 'https://github.com/kennethreitz/simplemind', about: 'Python client for AI providers' },
];

export const experience = [
  {
    role: 'Founding AI Engineer',
    company: 'KronosX AI Labs',
    dates: 'September 2025 to now',
    location: 'Bengaluru',
    description: 'Building the core platform for understanding data and generating synthetic data, with strict privacy and compliance.',
  },
  {
    role: 'Data Scientist Intern',
    company: 'Genpact India',
    dates: 'July to December 2024',
    location: 'Remote',
    description: 'Designed and improved a multimodal RAG pipeline, raising retrieval accuracy by 15%. Checked its answers with RAGAS and researched model deployment on Azure ML.',
  },
  {
    role: 'AI Engineer Intern',
    company: 'Mintosh Advisory',
    dates: 'January to April 2024',
    location: 'Remote',
    description: 'Led development of a digital avatar platform built on LLMs. Its FastAPI backend cut latency and inference costs by 16%, and experiments with Llama models raised accuracy by 12%.',
  },
];

export const otherProjects = [
  { name: 'LiteVec', url: 'https://github.com/abishek-ctrl/litevec', description: 'A small vector database I wrote to learn how they work inside. It adds metadata filters, deletes, saving to disk and a command line on top of FAISS.' },
  { name: 'PII Masker', url: 'https://github.com/abishek-ctrl/PII-Masker', description: 'Upload a PDF or Word file and get it back with the personal details blacked out. A DistilBERT model finds them.' },
  { name: 'Read-Viz', url: 'https://github.com/abishek-ctrl/read-viz', description: 'Turns a research paper into a graph you can click through, with a summary, images and tables for each section.' },
  { name: 'Agentic RAG', url: 'https://github.com/abishek-ctrl/Agentic-RAG-Thru-Langgraph', description: 'Ask questions across your PDF and Word files. Harder questions are split into smaller ones, answered one by one, then combined.' },
  { name: 'Hiring Scout', url: 'https://github.com/abishek-ctrl/hiring-scout', description: "A chatbot for first-round tech interviews. It asks 3 to 5 questions based on the candidate's own stack, then writes up an evaluation." },
  { name: 'Lung cancer detection', url: 'https://github.com/abishek-ctrl/Lung-Cancer-Detection-Thru-ML', description: 'Predicts lung cancer risk from 15 survey answers. I compared eight models and put one behind a small web form.' },
];
