export default function BigText({text, Tag = 'span'}) {   
    return (    
        <Tag className="big-text">{text}</Tag>
    )
}