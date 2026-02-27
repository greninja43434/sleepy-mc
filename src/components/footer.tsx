import Link from "next/link";

export function Footer() {
  return (
    <footer className="w-full border-t bg-secondary/50 py-12">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="font-bold text-lg mb-4 text-primary">Sleepy MC</h3>
          <p className="text-muted-foreground text-sm leading-relaxed">
            The ultimate Minecraft economy experience. Join a growing community, trade with others, and become the richest player on the server.
          </p>
        </div>
        <div>
          <h3 className="font-bold text-lg mb-4 text-primary">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/" className="hover:text-primary transition-colors">Home</Link></li>
            <li><Link href="/leaderboards" className="hover:text-primary transition-colors">Leaderboards</Link></li>
            <li><Link href="/info" className="hover:text-primary transition-colors">Information</Link></li>
            <li><Link href="/trading" className="hover:text-primary transition-colors">Trading Center</Link></li>
            <li><Link href="/advisor" className="hover:text-primary transition-colors">AI Economy Advisor</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-bold text-lg mb-4 text-primary">Connect</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Join our Discord to stay updated with the latest news and events.
          </p>
          <a
            href="https://discord.gg/U6SQPBFNUd"
            target="_blank"
            className="text-accent font-semibold hover:underline"
          >
            Join Discord Community
          </a>
        </div>
      </div>
      <div className="container mx-auto px-4 mt-12 pt-8 border-t text-center text-xs text-muted-foreground">
        &copy; {new Date().getFullYear()} Sleepy MC. Not an official Minecraft product. Not approved by or associated with Mojang or Microsoft.
      </div>
    </footer>
  );
}
