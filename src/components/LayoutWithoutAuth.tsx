import React from 'react'
import Navigation from './Navigation'
import Footer from './Footer'

export default function LayoutWithoutAuth({ children }: any) {
  return (
    <div className="min-h-screen bg-white">
    <Navigation />
    <main>{children}</main>
    <Footer />
  </div>
  )
}
