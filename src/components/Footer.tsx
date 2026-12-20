export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-paper">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 md:flex-row md:items-center md:justify-between md:px-8">
        <div>
          <p className="font-display text-base font-semibold tracking-tight text-ink">Dale Catibog</p>
          <p className="mt-1 text-sm text-muted">
            Front-End Developer, Graphic Designer &amp; Digital Illustrator
          </p>
        </div>
        <div className="flex flex-col gap-1 text-sm text-muted md:items-end">
          <p>&copy; {year} Dale Catibog. All rights reserved.</p>
          <p className="text-xs text-muted/80">dalecatibog.com</p>
        </div>
      </div>
    </footer>
  );
}
