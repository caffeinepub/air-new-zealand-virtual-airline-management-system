import LoginButton from '../auth/LoginButton';

export default function BrandHeader() {
  return (
    <header className="border-b border-border bg-card">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <img
            src="/assets/generated/airnz-style-mark.dim_512x512.png"
            alt="Air New Zealand"
            className="h-12 w-12 object-contain"
          />
          <div>
            <h1 className="text-xl font-bold text-foreground">Air New Zealand</h1>
            <p className="text-xs text-muted-foreground">Virtual Airline Management</p>
          </div>
        </div>
        <LoginButton />
      </div>
    </header>
  );
}
