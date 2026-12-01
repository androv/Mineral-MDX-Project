import MineralCodeBlock from "./atoms/MineralCodeBlock";
import MineralGallery from "./atoms/MineralGallery";
import MineralHeading from "./atoms/MineralHeading";
import MineralImage from "./atoms/MineralImage";
import MineralInlineCode from "./atoms/MineralInlineCode";
import MineralLink from "./atoms/MineralLink";
import MineralMap from "./atoms/MineralMap";

export const MineralComponents = {
  h1: (props: any) => (
    <div className="bg-m-inverted-bg border-l-4 border-m-accent rounded-2xl p-6 md:p-8 mb-10">
      <MineralHeading
        level={1}
        className="mt-0! mb-0! text-m-inverted-text!"
        {...props}
      />
    </div>
  ),
  // 2. H2 y H3 sin sombras
  h2: (props: any) => (
    <div className="clear-both bg-m-panel border border-m-border rounded-xl px-6 py-4 mb-6 mt-12">
      <MineralHeading level={2} className="m-0! border-none!" {...props} />
    </div>
  ),
  h3: (props: any) => <MineralHeading level={3} {...props} />,
  h4: (props: any) => <MineralHeading level={4} {...props} />,
  h5: (props: any) => <MineralHeading level={5} {...props} />,
  h6: (props: any) => <MineralHeading level={6} {...props} />,

  p: (props: any) => (
    <p
      className="text-lg text-m-sub leading-relaxed mb-6 px-2 md:px-4"
      {...props}
    />
  ),

  a: (props: any) => <MineralLink {...props} />,

  // 3. Listas y citas sin sombras
  ul: (props: any) => (
    <ul
      className="bg-m-panel border border-m-border rounded-xl p-6 list-disc list-outside ml-2 md:ml-4 pl-8 text-m-sub mb-8 space-y-3 marker:text-m-accent"
      {...props}
    />
  ),

  ol: (props: any) => (
    <ol
      className="bg-m-panel border border-m-border rounded-xl p-6 list-decimal list-outside ml-2 md:ml-4 pl-8 text-m-sub mb-8 space-y-3 marker:text-m-accent"
      {...props}
    />
  ),

  li: (props: any) => <li className="pl-2" {...props} />,

  hr: () => (
    <div className="clear-both my-14 flex items-center justify-center px-4">
      <div className="w-full h-0.75 bg-m-accent rounded-full opacity-90" />
    </div>
  ),

  blockquote: (props: any) => (
    <blockquote
      className="border-l-4 border-m-accent bg-m-panel px-6 py-5 my-8 mx-2 md:mx-4 rounded-r-xl rounded-l-sm text-m-sub italic"
      {...props}
    />
  ),

  pre: (props: any) => <MineralCodeBlock {...props} />,

  code: (props: any) => <MineralInlineCode {...props} />,

  img: (props: any) => <MineralImage {...props} />,

  MineralMap,

  MineralGallery,
};
