import MineralBlockquote from "./atoms/MineralBlockquote";
import MineralCodeBlock from "./atoms/MineralCodeBlock";
import MineralDivider from "./atoms/MineralDivider";
import MineralImage from "./atoms/MineralImage";
import MineralInlineCode from "./atoms/MineralInlineCode";
import MineralLink from "./atoms/MineralLink";
import MineralParagraph from "./atoms/MineralParagraph";
import MineralGallery from "./molecules/MineralGallery";
import MineralHeadingBox from "./molecules/MineralHeadingBox";
import MineralList from "./molecules/MineralList";
import MineralMap from "./molecules/MineralMap";

export const MineralComponents = {
  h1: (props: any) => <MineralHeadingBox level={1} {...props} />,
  h2: (props: any) => <MineralHeadingBox level={2} {...props} />,
  h3: (props: any) => <MineralHeadingBox level={3} {...props} />,
  h4: (props: any) => <MineralHeadingBox level={4} {...props} />,
  h5: (props: any) => <MineralHeadingBox level={5} {...props} />,
  h6: (props: any) => <MineralHeadingBox level={6} {...props} />,
  p: (props: any) => <MineralParagraph {...props} />,
  a: (props: any) => <MineralLink {...props} />,
  ul: (props: any) => <MineralList variant="unordered" {...props} />,
  ol: (props: any) => <MineralList variant="ordered" {...props} />,
  li: (props: any) => <li className="pl-2" {...props} />,
  hr: () => <MineralDivider />,
  blockquote: (props: any) => <MineralBlockquote {...props} />,
  pre: (props: any) => <MineralCodeBlock {...props} />,
  code: (props: any) => <MineralInlineCode {...props} />,
  img: (props: any) => <MineralImage {...props} />,
  MineralMap,
  MineralGallery,
};
