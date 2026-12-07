import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import group from "@/assets/workshop-recap/group.jpg.asset.json";
import community from "@/assets/workshop-recap/community.jpg.asset.json";
import everydayAi from "@/assets/workshop-recap/everyday-ai.jpg.asset.json";
import agentSession from "@/assets/workshop-recap/agent-session.jpg.asset.json";
import connections from "@/assets/workshop-recap/connections.jpg.asset.json";
import welcome from "@/assets/workshop-recap/welcome.jpg.asset.json";

const photos = [
  { asset: group, alt: "The first Internet Girls Thailand workshop group", width: 1152, height: 768 },
  { asset: everydayAi, alt: "A speaker sharing AI for everyday life with workshop participants", width: 1152, height: 768 },
  { asset: connections, alt: "Workshop participants together with the Internet Girls Thailand sign", width: 1152, height: 768 },
  { asset: welcome, alt: "Internet Girls Thailand welcome sign at the workshop", width: 768, height: 960 },
  { asset: agentSession, alt: "A workshop speaker and participants learning with their laptops", width: 1152, height: 768 },
  { asset: community, alt: "A group photo from GIRLS, COFFEE & AI#1", width: 1152, height: 768 },
];

export function WorkshopRecap() {
  const [selected, setSelected] = useState<number | null>(null);
  const photo = selected === null ? undefined : photos[selected];
  const move = (direction: number) => setSelected((current) => current === null ? null : (current + direction + photos.length) % photos.length);

  return (
    <section id="events" className="scroll-mt-24 px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-brand-dark">Event recap</p>
          <h2 className="mt-4 font-display text-4xl leading-tight lining-nums sm:text-6xl">GIRLS, COFFEE <em className="text-gradient">&amp; AI#1</em></h2>
          <p className="mt-5 text-lg font-semibold sm:text-2xl">AI for Everyday Life &amp; Build Your Own Agent</p>
        </div>
        <div className="mt-10 columns-1 gap-4 sm:columns-2 lg:columns-3">
          {photos.map((item, index) => (
            <Button
              key={item.asset.asset_id}
              variant="ghost"
              className="mb-4 block h-auto w-full break-inside-avoid overflow-hidden rounded-lg p-0 hover:bg-transparent"
              onClick={() => setSelected(index)}
              aria-label={`View photo ${index + 1}: ${item.alt}`}
              title="View photo"
            >
              <img src={item.asset.url} alt={item.alt} width={item.width} height={item.height} loading="lazy" className="block h-auto w-full transition-opacity hover:opacity-90" />
            </Button>
          ))}
        </div>
      </div>
      <Dialog open={photo !== undefined} onOpenChange={(open) => { if (!open) setSelected(null); }}>
        <DialogContent className="w-[calc(100%-2rem)] max-w-5xl rounded-lg p-3 pt-12 sm:p-5 sm:pt-12" aria-describedby={undefined} onKeyDown={(event) => {
          if (event.key === "ArrowLeft") move(-1);
          if (event.key === "ArrowRight") move(1);
        }}>
          <DialogTitle className="sr-only">GIRLS, COFFEE &amp; AI#1 workshop photos</DialogTitle>
          {photo && <img src={photo.asset.url} alt={photo.alt} className="mx-auto max-h-[70svh] w-full object-contain" />}
          <div className="flex items-center justify-between">
            <Button variant="outline" size="icon" onClick={() => move(-1)} aria-label="Previous photo" title="Previous photo"><ArrowLeft /></Button>
            <span className="text-sm text-muted-foreground">{selected === null ? 0 : selected + 1} / {photos.length}</span>
            <Button variant="outline" size="icon" onClick={() => move(1)} aria-label="Next photo" title="Next photo"><ArrowRight /></Button>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}