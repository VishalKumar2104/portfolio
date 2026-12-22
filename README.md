<a name="readme-top"></a>

# Vishal K — Space Portfolio

Personal developer portfolio for **Vishal K** — B.E. Computer Science Engineering graduate (2027), **Java Spring Boot Developer**, and **AWS Cloud Engineer** based in Tiruchirappalli, TN (open to relocate).

Built with **Next.js**, **React**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Three.js** (`@react-three/fiber` & `@react-three/drei`) featuring an interactive 3D starfield background, smooth scroll animations, and structured sections showcasing backend, cloud, and DevOps work.

## Table of Contents

- [Overview & Sections](#overview--sections)
- [Tech Stack](#tech-stack)
- [Folder Structure](#folder-structure)
- [Local Setup](#local-setup)
- [Dependencies](#dependencies)
- [Contact & Profiles](#contact--profiles)
- [License](#license)

## Overview & Sections

- **Hero (`#about-me`)** — Introduction, headline (`Java Spring Boot Developer | AWS Cloud Engineer | 2027 Graduate`), and background summary.
- **Skills (`#skills`)** — Visual technology badges and categorized skill sets covering:
  - *Programming Languages*: Java, SQL
  - *Backend Development*: Spring Boot, REST APIs, MVC Architecture, JPA/Hibernate, JDBC, JWT Authentication
  - *Cloud (AWS)*: EC2, S3, IAM, VPC, DynamoDB, CloudFront, CloudWatch, Lambda
  - *DevOps & Tools*: Docker, Linux, Git, GitHub, GitHub Actions (CI/CD), Nginx, systemd
  - *Databases*: MySQL, H2, DBMS
  - *Core Concepts*: Data Structures & Algorithms (`80+ LeetCode problems`), OOP, Role-Based Access Control
- **Experience (`#experience`)** — On-site **AWS Cloud Engineer Intern** at **V Dart** (Aug 2026 – Sep 2026), managing AWS EC2 instances, Docker containers, Linux servers, and GitHub Actions CI/CD pipelines.
- **Security & Performance Highlight** — Animated lock showcase highlighting secure architecture and deployment practices.
- **Projects (`#projects`)** — Featured Java Spring Boot & AWS projects:
  - **Secure Vault** (`Java · Spring Boot · MySQL/H2 · AWS EC2/S3`) — Document management with JWT auth, RBAC, BCrypt, SHA-256 checksums, Firebase OTP/email verification, Nginx, and systemd on Amazon Linux 2023.
  - **Hire Hub** (`Java · Spring Boot · MySQL · JPA/Hibernate · AWS EC2/S3`) — Recruitment portal with 20 REST API endpoints, 4-table MySQL schema, role-based access for Job Seekers & Recruiters, and S3 storage.
  - **Gym Management System** (`Java · Spring Boot · MySQL`) — Full-stack member and subscription management application using MVC architecture.
- **Education & Certifications (`#education`)** — B.E. CSE at J.J. College of Engineering and Technology (2023–2027, CGPA: 7.5), HSC/SSLC, and industry certifications.
- **Contact (`#contact`) & Footer** — Interactive Get In Touch section with one-click copy-to-clipboard for email (`vishalkumart2x@gmail.com`) and phone (`+91 9361628026`), direct `mailto:`/`tel:` actions, location, and profile cards for GitHub, LinkedIn, and LeetCode.

## Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router) & [React](https://react.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/), `clsx`, `tailwind-merge`
- **3D & Motion**: [Three.js](https://threejs.org/), `@react-three/fiber`, `@react-three/drei`, `maath`, [Framer Motion](https://www.framer.com/motion/)
- **Icons**: `react-icons`, `@heroicons/react`

## Folder Structure

<!--- FOLDER_STRUCTURE_START --->
```bash
space-portfolio/
  |- app/
    |-- apple-icon.png
    |-- favicon.ico
    |-- globals.css
    |-- icon1.png
    |-- icon2.png
    |-- layout.tsx
    |-- page.tsx
  |- components/
    |-- main/
    |-- sub/
  |- config/
    |-- index.ts
  |- constants/
    |-- index.ts
  |- lib/
    |-- motion.ts
    |-- utils.ts
  |- public/
  |- .eslintrc.json
  |- .gitignore
  |- eslint.config.mjs
  |- netlify.toml
  |- next.config.js
  |- package.json
  |- pnpm-lock.yaml
  |- pnpm-workspace.yaml
  |- postcss.config.js
  |- tailwind.config.ts
  |- tsconfig.json
```
<!--- FOLDER_STRUCTURE_END --->

## Local Setup

### Prerequisites

- **Node.js** (LTS recommended)
- **pnpm** (recommended, via `corepack enable`) or **npm**
- **Git**

### Installation & Running

1. Clone the repository:

   ```bash
   git clone https://github.com/VishalKumar2104/space-portfolio.git
   cd space-portfolio
   ```

2. Install dependencies:

   ```bash
   pnpm install
   ```

3. Start the development server:

   ```bash
   pnpm dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Start the Next.js development server |
| `pnpm build` | Build the production bundle |
| `pnpm start` | Serve the production build |
| `pnpm lint` | Run ESLint across the repository |

## Dependencies

<!--- DEPENDENCIES_START --->
- [@heroicons/react](https://www.npmjs.com/package/@heroicons/react): ^2.2.0
- [@react-three/drei](https://www.npmjs.com/package/@react-three/drei): ^10.7.9
- [@react-three/fiber](https://www.npmjs.com/package/@react-three/fiber): ^9.8.2
- [@types/node](https://www.npmjs.com/package/@types/node): ^26
- [@types/react](https://www.npmjs.com/package/@types/react): ^19
- [@types/react-dom](https://www.npmjs.com/package/@types/react-dom): ^19
- [@types/three](https://www.npmjs.com/package/@types/three): ^0.187.0
- [autoprefixer](https://www.npmjs.com/package/autoprefixer): ^10.6.2
- [clsx](https://www.npmjs.com/package/clsx): ^2.1.1
- [eslint](https://www.npmjs.com/package/eslint): ^10.15.0
- [eslint-config-next](https://www.npmjs.com/package/eslint-config-next): 16.4.6
- [framer-motion](https://www.npmjs.com/package/framer-motion): ^14.14.0
- [maath](https://www.npmjs.com/package/maath): ^0.10.8
- [next](https://www.npmjs.com/package/next): 16.4.6
- [postcss](https://www.npmjs.com/package/postcss): ^8
- [react](https://www.npmjs.com/package/react): 19.3.1
- [react-dom](https://www.npmjs.com/package/react-dom): 19.3.1
- [react-icons](https://www.npmjs.com/package/react-icons): ^5.7.0
- [react-intersection-observer](https://www.npmjs.com/package/react-intersection-observer): ^11.0.1
- [tailwind-merge](https://www.npmjs.com/package/tailwind-merge): ^3.6.0
- [tailwindcss](https://www.npmjs.com/package/tailwindcss): ^3.3.0
- [three](https://www.npmjs.com/package/three): ^0.187.0
- [typescript](https://www.npmjs.com/package/typescript): ^6

<!--- DEPENDENCIES_END --->

## Contact & Profiles

- **GitHub**: [github.com/VishalKumar2104](https://github.com/VishalKumar2104)
- **LinkedIn**: [linkedin.com/in/vishal-k-a2493441b](https://www.linkedin.com/in/vishal-k-a2493441b)
- **LeetCode**: [leetcode.com/u/vishal242006](https://leetcode.com/u/vishal242006)
- **Email**: [vishalkumart2x@gmail.com](mailto:vishalkumart2x@gmail.com)
- **Phone**: `+91 9361628026`
- **Location**: Tiruchirappalli, TN (Open to relocate)

## License

This project is licensed under the MIT License — see [LICENSE](./LICENSE) for details.

<p align="right">(<a href="#readme-top">back to top</a>)</p>
