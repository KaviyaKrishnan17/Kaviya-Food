
import "./globals.css";
import Link from "next/link";
import ClientProvider from "./Provider";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ClientProvider>
          <nav>
            <Link href="/Home">Home</Link>
            <Link href="/about">About</Link>
            <Link href="/menu">Menu</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/user">Users</Link>
            <Link href="items">Items</Link>
          </nav>

          <main>{children}</main>
        </ClientProvider>
      </body>
    </html>
  );
}
