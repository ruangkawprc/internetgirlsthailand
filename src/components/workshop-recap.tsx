import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import community from "@/assets/workshop-recap/community.jpg.asset.json";
import everydayAi from "@/assets/workshop-recap/everyday-ai.jpg.asset.json";
import agentSession from "@/assets/workshop-recap/agent-session.jpg.asset.json";
import connections from "@/assets/workshop-recap/connections.jpg.asset.json";

// Use the published Lovable origin so external deployments can serve CDN photos too.
const photoUrl = (asset: { url: string }) => new URL(asset.url, "https://internetgirlsthailand.lovable.app").href;

const photos = [
  { asset: community, alt: "A group photo from GIRLS, COFFEE & AI#1", width: 1152, height: 768 },
  { asset: everydayAi, alt: "A speaker sharing AI for everyday life with workshop participants", width: 1152, height: 768 },
  { asset: connections, alt: "Workshop participants together with the Internet Girls Thailand sign", width: 1152, height: 768 },
  { asset: agentSession, alt: "A workshop speaker and participants learning with their laptops", width: 1152, height: 768 },
];

export function WorkshopRecap() {
  const [selected, setSelected] = useState<number | null>(null);
  const photo = selected === null ? undefined : photos[selected];
  const move = (direction: number) => setSelected((current) => current === null ? null : (current + direction + photos.length) % photos.length);

  return (
    <section id="events" className="scroll-mt-24 px-5 py-12 sm:px-8 sm:py-16">
      <div className="recap-surface mx-auto max-w-6xl rounded-[2rem] border border-border/60 px-4 py-12 shadow-soft sm:rounded-[3rem] sm:px-12 sm:py-16">
        <div className="mx-auto max-w-4xl text-center">
          <div className="flex items-center justify-center gap-4">
            <span aria-hidden="true" className="h-px w-8 bg-brand-soft sm:w-14" />
            <p className="rounded-full border border-border/70 bg-card/70 px-5 py-2 text-[10px] font-bold uppercase tracking-[0.25em] text-brand-dark sm:text-xs">Event recap</p>
            <span aria-hidden="true" className="h-px w-8 bg-brand-soft sm:w-14" />
          </div>
          <h2 className="mt-6 font-display text-4xl leading-[1.15] tracking-tight lining-nums sm:text-6xl">GIRLS, COFFEE <em className="text-gradient">&amp; AI#1</em></h2>
          <p className="mx-auto mt-5 max-w-2xl text-base font-medium leading-relaxed sm:text-xl">AI for Everyday Life &amp; Build Your Own Agent</p>
        </div>
        <div className="mx-auto mt-10 grid max-w-4xl grid-cols-1 justify-items-center gap-5 sm:mt-12 sm:grid-cols-2 sm:gap-6">
          {photos.map((item, index) => (
            <Button
              key={item.asset.asset_id}
              variant="ghost"
              className="group block h-auto w-full overflow-hidden rounded-2xl border border-border/50 bg-card p-2 shadow-soft transition-shadow duration-300 hover:bg-card hover:shadow-brand focus-visible:ring-2 focus-visible:ring-offset-4 sm:p-2.5"
              onClick={() => setSelected(index)}
              aria-label={`View photo ${index + 1}: ${item.alt}`}
              title="View photo"
            >
              <img src={photoUrl(item.asset)} alt={item.alt} width={item.width} height={item.height} loading="lazy" className="mx-auto block h-auto w-full rounded-xl" />
            </Button>
          ))}
        </div>
      </div>
      <Dialog open={photo !== undefined} onOpenChange={(open) => { if (!open) setSelected(null); }}>
        <DialogContent className="w-[calc(100%-2rem)] max-w-5xl rounded-2xl border-border/70 bg-background p-3 pt-12 shadow-soft sm:rounded-3xl sm:p-5 sm:pt-12" aria-describedby={undefined} onKeyDown={(event) => {
          if (event.key === "ArrowLeft") move(-1);
          if (event.key === "ArrowRight") move(1);
        }}>
          <DialogTitle className="sr-only">GIRLS, COFFEE &amp; AI#1 workshop photos</DialogTitle>
          {photo && <img src={photoUrl(photo.asset)} alt={photo.alt} className="mx-auto max-h-[70svh] w-full rounded-xl object-contain" />}
          <div className="flex items-center justify-between">
            <Button variant="outline" size="icon" className="rounded-full" onClick={() => move(-1)} aria-label="Previous photo" title="Previous photo"><ArrowLeft /></Button>
            <span className="text-xs font-medium tracking-widest text-muted-foreground">{selected === null ? 0 : selected + 1} / {photos.length}</span>
            <Button variant="outline" size="icon" className="rounded-full" onClick={() => move(1)} aria-label="Next photo" title="Next photo"><ArrowRight /></Button>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}