# Abednego Kaume | Portfolio

Personal portfolio website of Abednego Thuranira Kaume, a Computer Science graduate (Laikipia University) and software developer.

**Live site:** https://abedi.netlify.app/

## Sections

- **Home**: introduction and links to my work and contact form
- **About**: background, certification and what I have been working on
- **Experience**: Systech Limited internship and attachment, Fedora Linux, and student mentoring
- **Skills**: languages, web, mobile, databases, Linux and open source, and DevOps tools
- **Projects**: selected projects with links to the code
- **Contact**: a contact form that sends email through EmailJS

## Built with

- [React 19](https://react.dev/) and [Vite](https://vite.dev/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/) for animation
- [Lucide](https://lucide.dev/) and React Icons
- [EmailJS](https://www.emailjs.com/) for the contact form
- Deployed on [Netlify](https://www.netlify.com/)

## Run it locally

You need [Node.js](https://nodejs.org/) installed.

```bash
git clone https://github.com/Abednego254/Portfolio-update.git
cd Portfolio-update
npm install
npm run dev
```

Then open the address Vite prints in the terminal, usually http://localhost:5173.

Other scripts:

```bash
npm run build     # production build into dist/
npm run preview   # serve the production build locally
npm run lint      # run ESLint
```

## Project structure

```
src/
  App.jsx             page layout and loading screen
  components/
    Navbar.jsx        top navigation
    Hero.jsx          landing section
    About.jsx         about me
    Experience.jsx    work and mentoring experience
    Skills.jsx        skills grouped by area
    Projects.jsx      project cards
    Contacts.jsx      contact form
    Footer.jsx        footer links
  assets/             profile photo and logo
```

## Updating the content

Most content lives in plain arrays at the top of each component, for example `projects` in `Projects.jsx`, `skills` in `Skills.jsx` and `experience` in `Experience.jsx`. Edit the array and the page updates.

## Contact

- Email: abednegokaume@gmail.com
- GitHub: https://github.com/Abednego254
- LinkedIn: https://www.linkedin.com/in/kaume-abednego-937469362
