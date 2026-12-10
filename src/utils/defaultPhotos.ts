// Firebase Storage is no longer available on the free plan, so avatars are
// generated from the user's name and the cover is a built-in gradient.
export const generatedAvatar = (name?: string) =>
  `https://api.dicebear.com/9.x/initials/svg?backgroundType=gradientLinear&seed=${encodeURIComponent(
    (name || '?').trim() || '?'
  )}`
export const defaultAvatar = generatedAvatar('?')
export const defaultCoverImage =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="400"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4f8cf7"/><stop offset="1" stop-color="#a66cf5"/></linearGradient></defs><rect width="1200" height="400" fill="url(#g)"/></svg>`
  )
