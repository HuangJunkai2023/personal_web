const paths = {
  arrow: "M5 12h14m-6-6 6 6-6 6",
  diagonal: "M5 19 19 5M6 5h13v13",
  down: "M12 3v18m-7-7 7 7 7-7",
  sun: "M16.5 12a4.5 4.5 0 1 1-9 0 4.5 4.5 0 1 1 9 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5",
  moon: "M20.9 13.2A9 9 0 0 1 10.8 3.1a9 9 0 1 0 10.1 10.1Z",
  globe: "M22 12a10 10 0 1 0-20 0 10 10 0 0 0 20 0ZM2 12h20M12 2c5.5 5 5.5 15 0 20-5.5-5-5.5-15 0-20Z",
  menu: "M3 8h18M3 16h18",
  close: "M5 5l14 14M19 5 5 19",
  play: "M6 3.8 20 12 6 20.2Z",
  trophy: "M6 3h12v6a6 6 0 0 1-12 0ZM6 5H2v1c0 4 2 6 5 6M18 5h4v1c0 4-2 6-5 6m-5 3v4m-5 2h10m-8 0 1-2h4l1 2",
  papers: "M9 2h8l4 4v12H9ZM16 2v5h5M5 6H3v16h12v-1m-3-11h6m-6 4h4",
  chip: "M5 5h14v14H5ZM9 9h6v6H9ZM9 2v3m6-3v3m-6 14v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3",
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
