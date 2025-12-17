import Link from 'next/link'
import React from 'react'

const Footer = () => {
    return (
        <footer className="w-full border-t border-t-foreground/10 p-8 flex justify-center text-center text-xs">
            <Link href="impressum">Impressum</Link>
        </footer>
    )
}

export default Footer