import parse from "html-react-parser";
export default function Paragraph({text, ...props}) {
    return <span {...props}>{parse(text)}</span>;
}