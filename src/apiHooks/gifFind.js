const baseUrl = `https://api.klipy.com/api/v1/${process.env.VUE_APP_GIF_KEY}/gifs/search`

const n = 11

export default async (text) => {
  const url = new URL(baseUrl)
  url.searchParams.set('page', 1)
  url.searchParams.set('per_page', n)
  url.searchParams.set('q', text)
  url.searchParams.set('locale', 'us')
  url.searchParams.set('content_filter', 'high')
  const res = await fetch(url)
  const rawData = await res.json()
  if (rawData.result) {
    const leng = rawData.data.data.length
    const index = Math.floor(Math.random() * leng)
    const { id, title, file } = rawData.data.data[index]
    if (file.hd.gif) {
      return { ...file.hd.gif, id, title }
    }
  }
  return false
}