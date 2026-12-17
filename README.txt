MUSHLAM FILMS — MOVIE WATCH PAGE VERSION

FILES
- index.html: website structure
- style.css: visual design and responsive layout
- script.js: movie catalogue and website behavior

ADD OR EDIT A MOVIE IN script.js
Each movie uses these fields:
- poster: direct poster image URL
- trailerUrl: YouTube watch URL, youtu.be URL, or /embed/ URL
- watchUrl: link to the full movie watch page
- downloadUrl: your authorized MediaFire share link

Example:
{
  id: 32,
  title: 'My Movie',
  genre: 'action',
  year: 2026,
  rating: 8.0,
  type: 'movie',
  badge: 'HD',
  poster: 'https://example.com/poster.jpg',
  trailerUrl: 'https://www.youtube.com/watch?v=VIDEO_ID',
  watchUrl: 'https://example.com/watch',
  downloadUrl: 'https://www.mediafire.com/file/FILE_ID/movie.mp4/file',
  desc: 'Movie description.'
},

The existing yt video IDs have been retained and converted into trailerUrl entries.
The full movie page opens when a user selects a movie card. It displays the trailer, movie details, watch/download links, and related films.

WhatsApp: replace 250YOURNUMBER in index.html (2 places) with your number, digits only.

Keep index.html, style.css, and script.js in the same folder. Open index.html in a browser to test.
Use only content and links you own or are authorized to share.
