import parse from "html-react-parser";

export default function BigText({text, Tag = 'span'}) {   
    return (    
        <Tag className="big-text">{parse(text)}</Tag>
    )
}