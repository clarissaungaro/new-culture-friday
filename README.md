
# NEW CULTURE FRIDAY

### Your weekly culture fix.

**One platform. One weekly drop. Endless new obsessions.**

New Culture Friday (NCF) is a digital editorial platform designed to simplify cultural discovery for a Gen Z audience.

The project brings together music, cinema, television, books, fashion, emerging talents and internet culture in one curated weekly destination.

Developed as an academic prototype for the Web Communication course at the University of Milan.

## Project Links

- [Live Website](https://clarissaungaro.github.io/new-culture-friday/)
- [Pitch Deck](https://clarissaungaro.github.io/new-culture-friday/deck/deck.html)
- [GitHub Repository](https://github.com/clarissaungaro/new-culture-friday)

## Concept and Objectives

In an increasingly fragmented digital environment, discovering new cultural content often requires navigating multiple platforms.

New Culture Friday aims to reduce information overload through editorial curation, offering a single weekly selection of relevant cultural discoveries.

The main objectives are:

- Simplify cultural discovery.
- Reduce information overload.
- Create a recognizable weekly editorial appointment.
- Encourage audience engagement and cultural curiosity.
- Develop an integrated digital communication strategy.

## Target Audience

The project primarily targets Generation Z: digitally connected, culturally curious users interested in music, fashion, entertainment and emerging online trends.

## Editorial Sections

| Section | Focus |
| --- | --- |
| On Repeat | Music, albums and playlists |
| On Screen | Films and television series |
| On the Shelf | Books and literary discoveries |
| The It List | Cultural personalities and creators |
| Trend Alert | Fashion, beauty and emerging trends |
| Under the Radar | Emerging artists and creative talents |
| Internet Made Me Do It | Viral content and internet culture |
| Current Obsession | The editorial highlight of the week |

## Website Features

- Responsive website design.
- Consistent visual identity.
- Self-rotating editorial carousel.
- Automatic rotation every five seconds.
- Manual carousel navigation and Play/Pause controls.
- Responsive carousel layout using CSS Flexbox.
- Support for reduced-motion preferences.
- Interactive editorial sections.
- Internal navigation and external hyperlinks.
- Access to audiovisual content through external platforms.
- Bilingual interface in English and Italian.
- Language preference stored through localStorage.
- Bilingual privacy notice and Privacy & Cookie Policy.
- Demonstrative newsletter subscription form.
- Social media integration through external links.

## Carousel Implementation

The homepage features a self-rotating carousel presenting four
weekly editorial highlights: Music, People, Screen and Trends.

The carousel combines semantic HTML, CSS Flexbox and Vanilla
JavaScript without relying on external carousel libraries.

### Layout and Functionality

- CSS Flexbox for horizontal card alignment.
- CSS transforms and transitions for smooth movement.
- JavaScript setInterval() for automatic rotation every five seconds.
- Previous and Next buttons for manual navigation.
- Play/Pause controls for user-controlled rotation.
- Dynamic counter displaying the visible cards.
- Bilingual controls in English and Italian.
- Responsive layout through CSS media queries.
- Support for reduced-motion preferences.

### Responsive Behaviour

| Device | Visible Cards |
| --- | --- |
| Desktop | 3 |
| Tablet | 2 |
| Mobile | 1 |

The carousel preserves the original editorial identity,
color palette, typography and photographic content.


## Visual Identity

The visual identity combines bold typography, vibrant colors and an editorial layout inspired by contemporary digital culture.

### Color Palette

| Color | HEX |
| --- | --- |
| Lime | #E6F25C |
| Pink | #F0C4E0 |
| Ink | #121212 |
| Paper | #F8F6F1 |
| Blue | #2B4BFF |

### Typography

- Archivo Black — headlines and visual identity.
- Inter — body text and interface elements.

## Communication Strategy

The communication strategy is built around a weekly editorial release, published every Friday.

The website acts as the central digital destination, supported by a planned newsletter and social media communication.

- Website: editorial content and cultural discovery.
- Newsletter: weekly curated selection and audience retention.
- Instagram: visual storytelling and community engagement.
- TikTok: short-form content and cultural discovery.
- Facebook: content distribution.
- X: cultural conversations and updates.

The newsletter and social media strategy are presented as part of the academic prototype. No active email marketing service or dedicated social media accounts are implemented.

The full plan is available in [marketing/email-and-social-plan.md](marketing/email-and-social-plan.md).

## Technologies

- HTML5 — website structure and semantic content.
- CSS3 — visual identity, layout and responsive design.
- CSS Flexbox — carousel layout, navigation and component alignment.
- CSS Grid — editorial sections and audiovisual cards.
- Vanilla JavaScript — carousel rotation, manual controls, language switching and privacy notice.
- LocalStorage — browser preference persistence.
- Quarto and Reveal.js — technical pitch deck.
- Git — version control.
- GitHub — repository management.
- GitHub Pages — website hosting.
- Visual Studio Code — development environment.

## Project Structure

```text
new-culture-friday/
├── deck/
│   ├── deck_files/
│   ├── deck.qmd
│   ├── deck.html
│   └── deck.css
├── imgs/
├── js/
│   ├── language.js
│   ├── cookies.js
│   └── carousel.js
├── marketing/
│   └── email-and-social-plan.md
├── pages/
│   ├── about.html
│   ├── sections.html
│   └── privacy.html
├── .gitignore
├── index.html
├── mystyle.css
├── LICENSE
└── README.md
```
The deck_files/ directory contains the supporting resources automatically generated by Quarto for the Reveal.js presentation.

## Local Installation

Clone the repository:

```bash
git clone https://github.com/clarissaungaro/new-culture-friday.git
```

Open the project folder in Visual Studio Code.

Launch index.html using Live Server or open it directly in a web browser.

No backend or database installation is required.

## Privacy and Prototype Status

New Culture Friday is a non-commercial academic prototype.

The website uses localStorage to remember language preferences and the dismissal of the privacy notice.

The newsletter form is demonstrative and does not provide an active subscription service.

External platforms and third-party services are subject to their respective privacy policies.

## Image Credits and External Content

Photographs used in New Culture Friday are sourced from
[Pexels](https://www.pexels.com/) and [Unsplash](https://unsplash.com/)
and are stored locally in the `imgs/` directory.

The images are used for illustrative and editorial purposes
within a non-commercial academic project, subject to the
[Pexels License](https://www.pexels.com/license/) and the
[Unsplash License](https://unsplash.com/license).

Audiovisual content is accessed through external links
to YouTube, Spotify and TikTok.

Third-party visual and audiovisual materials remain subject
to their respective copyright and licensing terms.

## Author

**Clarissa Ungaro**

Master's student in Corporate Communication  
University of Milan  
Web Communication — Academic Year 2026/2027

## License

The original project code is released under the MIT License.

Third-party images, audiovisual content and external resources remain subject to their respective rights and licenses.

---

**Stay curious. Stay in the loop. See you next Friday.**
