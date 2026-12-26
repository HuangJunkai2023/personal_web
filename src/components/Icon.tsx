const paths = {
  arrow: "M5 12h14m-6-6 6 6-6 6",
  diagonal: "M5 19 19 5M6 5h13v13",
  down: "M12 3v18m-7-7 7 7 7-7",
  globe: "M22 12a10 10 0 1 0-20 0 10 10 0 0 0 20 0ZM2 12h20M12 2c5.5 5 5.5 15 0 20-5.5-5-5.5-15 0-20Z",
  menu: "M3 8h18M3 16h18",
  close: "M5 5l14 14M19 5 5 19",
  person: "M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM4.5 21v-1a6 6 0 0 1 6-5h3a6 6 0 0 1 6 5v1",
  github: "M9 22v-3.8c-4.6 1.4-4.6-2-6.5-2.4M15 22v-3.8c0-1.1-.2-1.7-.9-2.2 3-.4 6.2-1.5 6.2-6.7a5.2 5.2 0 0 0-1.4-3.6A5 5 0 0 0 18.7 2s-1.1-.4-3.9 1.4a13 13 0 0 0-5.6 0C6.4 1.6 5.3 2 5.3 2a5 5 0 0 0-.2 3.7 5.2 5.2 0 0 0-1.4 3.6c0 5.2 3.2 6.3 6.2 6.7-.7.5-.9 1.1-.9 2.2",
};

export default function Icon({ name, size = 18 }: { name: keyof typeof paths; size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[name]} />
    </svg>
  );
}
