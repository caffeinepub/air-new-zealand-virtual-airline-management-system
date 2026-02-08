import LoginButton from '../components/auth/LoginButton';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-background relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: 'url(/assets/generated/fern-pattern.dim_2048x2048.png)',
          backgroundSize: '400px',
          backgroundRepeat: 'repeat',
        }}
      />
      <Card className="w-full max-w-md relative z-10">
        <CardHeader className="text-center space-y-4">
          <img
            src="/assets/generated/airnz-style-mark.dim_512x512.png"
            alt="Air New Zealand"
            className="h-24 w-24 mx-auto object-contain"
          />
          <div>
            <CardTitle className="text-2xl">Air New Zealand</CardTitle>
            <CardDescription className="text-base mt-2">
              Virtual Airline Management System
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2 text-center text-sm text-muted-foreground">
            <p>
              Welcome to the Air New Zealand Virtual Airline. Sign in with Internet Identity to access your account.
            </p>
            <p>
              New users will be registered automatically as passengers. Staff accounts are managed by administrators.
            </p>
          </div>
          <div className="flex justify-center">
            <LoginButton />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
