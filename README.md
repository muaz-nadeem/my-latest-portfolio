# Moaz Nadeem: Portfolio

My personal portfolio site. I'm an AI/ML and full stack engineer who builds LLM agents, RAG pipelines and the products around them.

[LinkedIn](https://linkedin.com/in/muaznadeem) · [GitHub](https://github.com/muaz-nadeem) · [Email](mailto:muazndm128@gmail.com) · [CV](public/moaz-nadeem-resume.pdf)

## Featured projects

| Project | What it does | Built with |
| --- | --- | --- |
| [Uraan](https://github.com/muaz-nadeem/cohort-1-squad-himalaya---urdu-AI-tutor) ([demo](https://drive.google.com/file/d/1qNwxJUkLA4E-aNBx69MputGQ2Z6EKKOT/view?usp=sharing)) | Voice AI tutor that answers from students' textbooks, with page-level citations | FastAPI, Next.js, Groq, pgvector, Docker |
| [ClipSeek](https://github.com/muaz-nadeem/clipseek) ([demo](https://drive.google.com/file/d/1qcB_KULgVPdBhNFg8s_A-XR3EVKfEYQQ/view?usp=sharing)) | Finds moments in a video from a plain-language description | React, FastAPI, PostgreSQL, YOLOv8, CLIP |
| [Company Research Agent](https://github.com/muaz-nadeem/company-research-agent) | Four LangGraph agents that research a company, check the findings and write a brief | LangGraph, FastAPI, Tavily, Supabase |
| CI/CD Pipeline on AWS | Lints, tests, builds and deploys a Dockerized app to three EC2 environments | GitHub Actions, Docker, AWS EC2 and ECR |

## About this site

A single-page React app with in-page navigation, scroll animations and a responsive layout.

- React 19, TypeScript and Vite
- GSAP (ScrollTrigger and ScrollSmoother) for animation
- Bootstrap for the grid, plus custom CSS

### Run it locally

You need Node.js 20, or 22 and newer.

```bash
git clone https://github.com/muaz-nadeem/my-latest-portfolio.git
cd my-latest-portfolio
npm install
npm run dev
```

Then open the address Vite prints, usually http://localhost:5173.

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build for production into `dist/` |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |

### Where things are

| Path | Contents |
| --- | --- |
| `src/data/profile.ts` | All the site's content: bio, skills, projects, experience and achievements |
| `src/shared/sections/index-5/` | The page sections and their styles |
| `src/pages/ProjectsPage.tsx` | The all-projects page at `/projects` |
| `src/layouts/MainLayout.tsx` | Header, side menu, footer and smooth scrolling |
| `public/assets/portfolio/` | Portrait and project images |

### Deployment

`vercel.json` sends every route to `index.html`, so the repo can be imported into Vercel as it is.

## Credits

The design is adapted from the [GSAP Portfolio](https://github.com/Talhaahmd/GSAP_Portfolio) template. The content and portrait are my own, so please replace them if you reuse the code.
