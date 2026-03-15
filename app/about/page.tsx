import {
  Button,
  Badge,
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardAction,
  CardContent,
  CardFooter,
} from "@ani-ui/anis";

export default function AboutPage() {
  return (
    <main className="min-h-screen grid place-items-center p-6">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Paket Pro</CardTitle>
          <CardDescription>Untuk tim kecil hingga menengah</CardDescription>
          <CardAction>
            <Badge variant="destructive">Populer</Badge>
          </CardAction>
        </CardHeader>
        <CardContent>
          <p className="text-3xl font-bold">
            Rp 199.000
            <span className="text-sm font-normal text-muted-foreground">
              /bln
            </span>
          </p>
          <ul className="mt-3 space-y-1 text-sm text-muted-foreground">
            <li>✓ 10 pengguna</li>
            <li>✓ 50 GB penyimpanan</li>
            <li>✓ Dukungan prioritas</li>
          </ul>
        </CardContent>
        <CardFooter>
          <Button className="w-full">Mulai Berlangganan</Button>
        </CardFooter>
      </Card>
    </main>
  );
}
