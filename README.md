# Dr. Subhasish Das — Academic Portfolio (multi-page + blog)

Static HTML/CSS/JS. No build tools needed — open `index.html` in a browser, or upload the folder to GitHub Pages / Netlify / any web host.

## Pages
| File | Content |
|---|---|
| `index.html` | Home: hero, highlights, latest publications, patents, latest blog posts |
| `about.html` | Profile, interests, experience |
| `research.html` | Research areas, thesis, expertise |
| `publications.html` | All publications with filter + search |
| `patents-projects.html` | Patents and Bharat 5G project |
| `achievements.html` | Awards, mentoring, academic service |
| `education.html` | Degrees, certifications, FDPs, skills |
| `contact.html` | Contact details + message form (opens email app) |
| `blog/index.html` | Blog home (search + category filter) |
| `blog/welcome.html` | First post |
| `blog/post-template.html` | Template for new posts (not indexed) |
| `404.html` | Not-found page |

## Adding a new blog post
1. Copy `blog/post-template.html` to `blog/my-new-post.html`.
2. Edit the `<title>`, description, headline, category, date and content (instructions are in the file). Delete the `<meta name="robots" content="noindex">` line.
3. Open `assets/js/posts.js` and add an entry at the top of the list (use `status: "published"`). It then appears automatically on the blog page and in the home page "From the blog" section.
4. Optional cover image: put it in `assets/images/` and add `cover: "assets/images/your-image.jpg"` to the entry.

Entries marked `status: "upcoming"` show a "Coming soon" badge — edit or remove the sample ones in `posts.js`.

## Notes
- Light/dark theme follows the visitor's system setting and is remembered after toggling.
- Colours, fonts and spacing are CSS variables at the top of `assets/css/style.css`.
- The contact form opens the visitor's email app (no server needed). For a real form backend, connect a service such as Formspree.
- Please verify publication details, patent numbers and contact info before launch. The CV declaration is intentionally not reproduced.
