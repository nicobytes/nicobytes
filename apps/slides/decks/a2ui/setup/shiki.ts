// Brighter syntax colours for the dark code panels (the default theme greys out punctuation)
export default function setupShiki() {
  return {
    themes: {
      light: 'github-light',
      dark: 'github-dark',
    },
  }
}
