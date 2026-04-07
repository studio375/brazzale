import parse from "html-react-parser";
export default function Paragraph({text}) {
    return (
        <>
            <span>{parse(text)}</span>
        </>
    );
}