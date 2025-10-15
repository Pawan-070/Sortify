import Header from "../Header";
import { ThemeProvider } from "../ThemeProvider";

export default function HeaderExample() {
  return (
    <ThemeProvider>
      <Header />
      <div className="p-4 bg-background min-h-[200px]">
        <p className="text-muted-foreground">Content below header</p>
      </div>
    </ThemeProvider>
  );
}
