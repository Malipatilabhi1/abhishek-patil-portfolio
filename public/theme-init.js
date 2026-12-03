// Runs before first paint (loaded as a blocking script from index.html) so a saved light theme never flashes dark.
try {
  if (localStorage.getItem('portfolio-theme') === 'light') {
    document.documentElement.dataset.theme = 'light'
    document.querySelector('meta[name="theme-color"]').setAttribute('content', '#f7f4ec')
  }
} catch {}
