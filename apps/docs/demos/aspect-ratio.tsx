import { AspectRatio } from "szym-ui";

export default function AspectRatioDemo() {
  return (
    <AspectRatio ratio={16 / 9} className="max-w-md rounded-card">
      <img src="/szym-ui/landscape.svg" alt="Mountains under a pale sky" className="size-full object-cover" />
    </AspectRatio>
  );
}
