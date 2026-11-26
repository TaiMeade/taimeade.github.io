// The Worker in front of the site: www.taimeade.com → taimeade.com (one
// address for links and search engines); everything else is the built site.
export default {
  async fetch(request, env) {
    const url = new URL(request.url)
    if (url.hostname === 'www.taimeade.com') {
      url.hostname = 'taimeade.com'
      return Response.redirect(url.toString(), 301)
    }
    return env.ASSETS.fetch(request)
  },
}
