'use client'

import { useState } from 'react'
import { Heart } from 'fmicon-react'

export default function FavouriteButton() {
  const [favourite, setFavourite] = useState(false)

  return (
    <button
      type="button"
      className="favourite"
      aria-pressed={favourite}
      onClick={() => setFavourite(!favourite)}
    >
      <Heart variant={favourite ? 'bold' : 'linear'} color={favourite ? '#dc2626' : undefined} />
      Favourite
    </button>
  )
}
